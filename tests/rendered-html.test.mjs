import assert from "node:assert/strict";
import test from "node:test";

const baseUrl = process.env.TEST_BASE_URL ?? "http://localhost:3001";
const routes = [
  "/",
  "/places",
  "/places/abhayagiri-vihara",
  "/stay",
  "/packages",
  "/contact",
  "/reviews",
];

for (const route of routes) {
  test(`renders ${route} with shared navigation and page content`, async () => {
    const response = await fetch(new URL(route, baseUrl), {
      signal: AbortSignal.timeout(30000),
    });
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /text\/html/);
    const html = await response.text();
    assert.match(html, /<h1[\s>]/);
    assert.match(html, /Anuradhapura/);
    assert.match(html, /href="\/places"/);
    assert.match(html, /href="\/contact"/);
    assert.doesNotMatch(html, /Your site is taking shape|Building your site/);
  });
}

test("unknown routes render a 404", async () => {
  const response = await fetch(new URL("/nonexistent-refactor-test", baseUrl), {
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(response.status, 404);
});

test("homepage reading guide preserves seven native anchors and inquiry context", async () => {
  const response = await fetch(new URL("/", baseUrl), { signal: AbortSignal.timeout(30000) });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /aria-label="Sacred places reading guide"/);
  for (let index = 1; index <= 7; index++) {
    const number = String(index).padStart(2, "0");
    assert.match(html, new RegExp(`href="#place-${number}"`));
    assert.match(html, new RegExp(`id="place-${number}"`));
  }
  assert.match(html, /href="\/contact\?journey=ancient-anuradhapura"/);
  assert.match(html, /aria-label="Enlarge photo of Ruwanweli Maha Seya"/);
});

test("Stay links use the Green Village custom domain and expose photo controls", async () => {
  const response = await fetch(new URL("/stay", baseUrl), {
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /href="https:\/\/greenvillagehomestay\.com\/"/);
  assert.match(html, /href="https:\/\/greenvillagehomestay\.com\/stay"/);
  assert.doesNotMatch(html, /green-village-six\.vercel\.app/);
  assert.match(html, /aria-label="Next photo"/);
  assert.match(html, /aria-label="View photo 1" aria-pressed="true"/);
});

test("metadata ignores untrusted forwarded host headers", async () => {
  const response = await fetch(new URL("/", baseUrl), {
    headers: {
      "x-forwarded-host": "untrusted.invalid",
      "x-forwarded-proto": "https",
    },
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.doesNotMatch(html, /https:\/\/untrusted\.invalid/);
  assert.match(html, /property="og:image"/);
});

test("enquiry endpoint validates input before attempting email delivery", async () => {
  const response = await fetch(new URL("/api/enquiries", baseUrl), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ name: "" }),
    signal: AbortSignal.timeout(30000),
  });
  assert.equal(response.status, 400);
  assert.deepEqual(await response.json(), {
    ok: false,
    message: "Please check the form fields and try again.",
  });
});

test("enquiry endpoint caps streamed request bodies", async () => {
  const body = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      controller.enqueue(encoder.encode(" ".repeat(9000)));
      controller.enqueue(encoder.encode(" ".repeat(9000)));
      controller.close();
    },
  });
  const response = await fetch(new URL("/api/enquiries", baseUrl), {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    duplex: "half",
    signal: AbortSignal.timeout(10000),
  });
  assert.equal(response.status, 413);
});

test("home serves responsive static images and defers the full-size dialog photo", async () => {
  const response = await fetch(new URL("/", baseUrl), { signal: AbortSignal.timeout(10000) });
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  const html = await response.text();
  assert.doesNotMatch(html, /\/_next\/image\?|Full view of Ruwanweli Maha Seya/);
  const heroPath = html.match(/\/media\/optimized\/ruwanweliseya-480-[a-f0-9]+\.webp/)?.[0];
  assert.ok(heroPath, "expected a responsive WebP hero variant");
  const image = await fetch(new URL(heroPath, baseUrl), { signal: AbortSignal.timeout(10000) });
  assert.equal(image.status, 200);
  assert.match(image.headers.get("cache-control") ?? "", /immutable/);
  assert.ok((await image.arrayBuffer()).byteLength < 25000);
});

for (const route of ["/", "/packages"]) {
  test(`${route} includes the official ancient-city tour details`, async () => {
    const response = await fetch(new URL(route, baseUrl), {
      signal: AbortSignal.timeout(30000),
    });
    assert.equal(response.status, 200);
    const html = await response.text();
    for (const detail of ["official tour guide", "alms hall", "Jetavanaramaya", "Museum", "Royal Pleasure Gardens", "Vessagiriya Monastery Complex", "Buddhism", "traditions"]) {
      assert.ok(html.toLowerCase().includes(detail.toLowerCase()), `${route} is missing ${detail}`);
    }
    assert.doesNotMatch(html, /The Complete Guided Route|The 7 Sacred Places/);
  });
}
