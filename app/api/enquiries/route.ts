const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_RECIPIENT = "hmgheenkenda@gmail.com";
const MAX_BODY_BYTES = 16_384;

const allowedTravellers = new Set(["1", "2", "3-4", "5+"]);
const allowedInterests = new Set([
  "",
  "ancient-anuradhapura",
  "ancient-mihintale",
  "wilpattu-tourism",
  "custom",
  "ruwanweliseya",
  "isurumuniya",
  "jetavanaramaya",
  "jaya-sri-maha-bodhi",
  "abhayagiri-vihara",
  "thuparamaya",
  "lankarama",
  "mihintale",
  "wilpattu",
]);

type Enquiry = {
  name: string;
  email: string;
  country: string;
  date: string;
  travellers: string;
  interest: string;
  journey: string;
  website: string;
};

function readString(value: unknown, maximumLength: number) {
  if (typeof value !== "string") return null;
  const normalized = value.trim();
  if (normalized.length > maximumLength) return null;
  return normalized;
}

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) && value.length <= 254;
}

function isValidDate(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().startsWith(value);
}

function validateEnquiry(input: unknown): Enquiry | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const value = input as Record<string, unknown>;
  const name = readString(value.name, 100);
  const email = readString(value.email, 254);
  const country = readString(value.country, 100);
  const date = readString(value.date, 10);
  const travellers = readString(value.travellers, 4);
  const interest = readString(value.interest, 80);
  const journey = readString(value.journey, 2_000);
  const website = readString(value.website ?? "", 200);

  if (
    !name ||
    name.length < 2 ||
    !email ||
    !isValidEmail(email) ||
    !country ||
    country.length < 2 ||
    !date ||
    !isValidDate(date) ||
    !travellers ||
    !allowedTravellers.has(travellers) ||
    interest === null ||
    !allowedInterests.has(interest) ||
    journey === null ||
    website === null
  ) {
    return null;
  }

  return { name, email, country, date, travellers, interest, journey, website };
}

function escapeHtml(value: string) {
  return value.replace(
    /[&<>'"]/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[
        character
      ] ?? character,
  );
}

function labelInterest(value: string) {
  if (!value) return "Help me choose";
  return value
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function jsonResponse(body: Record<string, unknown>, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

async function readEnquiryBody(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return "";

  const decoder = new TextDecoder("utf-8", { fatal: true });
  let bytes = 0;
  let body = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return body + decoder.decode();

      bytes += value.byteLength;
      if (bytes > MAX_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.split(";", 1)[0].trim().toLowerCase() !== "application/json") {
    return jsonResponse({ ok: false, message: "Please submit the enquiry form again." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return jsonResponse({ ok: false, message: "The enquiry is too large." }, 413);
  }

  let input: unknown;
  try {
    const body = await readEnquiryBody(request);
    if (body === null) {
      return jsonResponse({ ok: false, message: "The enquiry is too large." }, 413);
    }
    input = JSON.parse(body);
  } catch {
    return jsonResponse({ ok: false, message: "Please submit the enquiry form again." }, 400);
  }

  const enquiry = validateEnquiry(input);
  if (!enquiry) {
    return jsonResponse(
      { ok: false, message: "Please check the form fields and try again." },
      400,
    );
  }

  // Bots commonly fill hidden fields. Return a neutral success without sending mail.
  if (enquiry.website) {
    return jsonResponse({ ok: true }, 200);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  const to = process.env.RESEND_TO_EMAIL ?? DEFAULT_RECIPIENT;

  if (!apiKey || !from) {
    console.error("[enquiries] Resend is missing RESEND_API_KEY or RESEND_FROM_EMAIL.");
    return jsonResponse(
      { ok: false, message: "Email delivery is being configured. Please try again later." },
      503,
    );
  }

  const requestId = crypto.randomUUID();
  const interest = labelInterest(enquiry.interest);
  const journeyText = enquiry.journey || "No additional notes supplied.";
  const subjectName = enquiry.name.replace(/[\r\n]+/g, " ");
  const text = [
    "New private tour enquiry",
    "",
    `Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Country: ${enquiry.country}`,
    `Preferred date: ${enquiry.date}`,
    `Travellers: ${enquiry.travellers}`,
    `Interest: ${interest}`,
    "",
    "Traveller notes:",
    journeyText,
    "",
    `Reference: ${requestId}`,
  ].join("\n");

  const html = `
    <div style="font-family:Arial,sans-serif;color:#17231c;line-height:1.6;max-width:640px">
      <h1 style="font-family:Georgia,serif;font-weight:400">New private tour enquiry</h1>
      <table style="width:100%;border-collapse:collapse">
        <tbody>
          <tr><td style="padding:8px 0;color:#68736c">Name</td><td style="padding:8px 0"><strong>${escapeHtml(enquiry.name)}</strong></td></tr>
          <tr><td style="padding:8px 0;color:#68736c">Email</td><td style="padding:8px 0">${escapeHtml(enquiry.email)}</td></tr>
          <tr><td style="padding:8px 0;color:#68736c">Country</td><td style="padding:8px 0">${escapeHtml(enquiry.country)}</td></tr>
          <tr><td style="padding:8px 0;color:#68736c">Preferred date</td><td style="padding:8px 0">${escapeHtml(enquiry.date)}</td></tr>
          <tr><td style="padding:8px 0;color:#68736c">Travellers</td><td style="padding:8px 0">${escapeHtml(enquiry.travellers)}</td></tr>
          <tr><td style="padding:8px 0;color:#68736c">Interest</td><td style="padding:8px 0">${escapeHtml(interest)}</td></tr>
        </tbody>
      </table>
      <h2 style="font-family:Georgia,serif;font-weight:400;margin-top:28px">Traveller notes</h2>
      <p style="white-space:pre-wrap">${escapeHtml(journeyText)}</p>
      <p style="margin-top:28px;color:#68736c;font-size:12px">Reference: ${requestId}</p>
    </div>`;

  let resendResponse: Response;
  try {
    resendResponse = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      redirect: "error",
      signal: AbortSignal.timeout(8_000),
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `tour-enquiry/${requestId}`,
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: enquiry.email,
        subject: `Tour enquiry from ${subjectName}`,
        html,
        text,
        tags: [{ name: "source", value: "website-enquiry" }],
      }),
    });
  } catch {
    console.error("[enquiries] Could not reach Resend.");
    return jsonResponse(
      { ok: false, message: "We could not send your enquiry. Please try again shortly." },
      502,
    );
  }

  if (!resendResponse.ok) {
    console.error(`[enquiries] Resend returned HTTP ${resendResponse.status}.`);
    return jsonResponse(
      { ok: false, message: "We could not send your enquiry. Please try again shortly." },
      502,
    );
  }

  return jsonResponse({ ok: true }, 200);
}
