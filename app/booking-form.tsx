"use client";

import { FormEvent, useState } from "react";

type SubmissionStatus = "idle" | "sending" | "sent" | "error";

export default function BookingForm({
  initialInterest = "",
}: {
  initialInterest?: string;
}) {
  const [status, setStatus] = useState<SubmissionStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function submitBooking(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = (await response.json().catch(() => null)) as
        | { message?: string }
        | null;

      if (!response.ok) {
        throw new Error(result?.message || "We could not send your enquiry.");
      }

      form.reset();
      setStatus("sent");
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "We could not send your enquiry. Please try again.",
      );
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="booking-form-wrapper">
        <div className="booking-success" role="status" aria-live="polite">
          <span className="success-icon">✓</span>
          <p className="kicker">Enquiry sent</p>
          <h3>Thank you. Your journey starts here.</h3>
          <p>
            Your enquiry has been delivered. We&apos;ll review the details and
            reply to the email address you provided.
          </p>
          <button type="button" onClick={() => setStatus("idle")}>
            Send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const errorNotice = status === "error" ? (
    <p className="booking-form-status booking-form-error" role="alert">
      {errorMessage}
    </p>
  ) : (
    <p className="booking-form-status" aria-live="polite">
      {status === "sending" ? "Sending your enquiry securely…" : ""}
    </p>
  );

  return (
    <div className="booking-form-wrapper">
      <div className="booking-form-header">
        <span className="booking-form-eyebrow">Private Tour Enquiry</span>
        <h2 className="booking-form-title">
          Plan Your <em>Private Journey</em>
        </h2>
        <p className="booking-form-subtitle">
          No payment required. Tell us about your ideal visit and we&apos;ll
          craft a personalised itinerary just for you.
        </p>
      </div>

      <form
        className="booking-form"
        onSubmit={submitBooking}
        onChange={() => {
          if (status === "error") setStatus("idle");
        }}
      >
        <div className="honeypot-field" aria-hidden="true">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <div className="booking-fields-grid">
          <div className="field full">
            <label htmlFor="name">Your Name</label>
            <input
              id="name"
              name="name"
              autoComplete="name"
              placeholder="How should we address you?"
              maxLength={100}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              maxLength={254}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="country">Country of Origin</label>
            <input
              id="country"
              name="country"
              autoComplete="country-name"
              placeholder="Where are you travelling from?"
              maxLength={100}
              required
            />
          </div>

          <div className="field">
            <label htmlFor="date">Preferred Date</label>
            <input id="date" name="date" type="date" required />
          </div>

          <div className="field">
            <label htmlFor="travellers">Number of Travellers</label>
            <select id="travellers" name="travellers" defaultValue="2">
              <option value="1">1 traveller</option>
              <option value="2">2 travellers</option>
              <option value="3-4">3–4 travellers</option>
              <option value="5+">5+ travellers</option>
            </select>
          </div>

          <div className="field full">
            <label htmlFor="interest">Journey Interest</label>
            <select
              id="interest"
              name="interest"
              defaultValue={initialInterest}
            >
              <option value="">Help me choose</option>
              <option value="ancient-anuradhapura">
                Ancient Places Anuradhapura ($13/person · 8:30 AM–2:30 PM)
              </option>
              <option value="ancient-mihintale">
                Ancient Place Mihintale ($13/person · 8:30 AM–2:30 PM)
              </option>
              <option value="wilpattu-tourism">
                Wilpattu Tourism Safari ($30/person + $180 Jeep · 8:30 AM–2:30
                PM)
              </option>
              <option value="custom">Custom Private Route</option>
              <option value="ruwanweliseya">Ruwanweliseya Stupa</option>
              <option value="isurumuniya">Isurumuniya Rock Temple</option>
              <option value="jetavanaramaya">Jetavanaramaya Stupa</option>
              <option value="jaya-sri-maha-bodhi">Jaya Sri Maha Bodhi</option>
              <option value="abhayagiri-vihara">Abhayagiri Vihara</option>
              <option value="thuparamaya">Thuparamaya Stupa</option>
              <option value="lankarama">Lankarama Stupa</option>
              <option value="mihintale">Mihintale Sacred Hill</option>
              <option value="wilpattu">Wilpattu National Park</option>
            </select>
          </div>

          <div className="field full">
            <label htmlFor="journey">What would make this trip special?</label>
            <textarea
              id="journey"
              name="journey"
              rows={4}
              maxLength={2000}
              placeholder="Tell us about your interests, pace, dietary needs, or places on your wish list…"
            />
          </div>
        </div>

        {errorNotice}

        <div className="booking-form-footer">
          <div className="booking-form-assurance">
            <span className="assurance-icon" aria-hidden="true">
              🔒
            </span>
            <p>
              No payment needed. We&apos;ll shape the itinerary with you first.
            </p>
          </div>
          <button
            className="button button-gold booking-submit-btn"
            type="submit"
            disabled={status === "sending"}
          >
            {status === "sending" ? "Sending enquiry…" : "Send enquiry"}
          </button>
        </div>
      </form>
    </div>
  );
}
