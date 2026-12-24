import { SiteImage as Image } from "@/app/_components/site-image";
import { HeroPhoto } from "./_components/hero-photo";
import { GuideHighlights } from "./_components/guide-highlights";
import { CtaStrip } from "./_components/cta-strip";
import { ItineraryGuide } from "./_components/itinerary-guide";
import { PhotoCard } from "./_components/photo-card";
import { reviews } from "./_data/site";

import {
  sacredPlacesList,
  destinationOverview,
  guideHighlights,
  journeyPhotos,
  pageDirectory,
} from "./_data/home";

export default function HomePage() {
  return (
    <main>
      {/* 1. Premium, editorial introduction */}
      <section className="home-hero premium-home-hero">
        <div className="shell home-hero-content premium-hero-grid">
          <div className="hero-story-col">
            <h1>
              Ancient stories. <br />
              <em>Beautifully guided.</em>
            </h1>

            <p className="hero-human-lead">
              Explore Anuradhapura with an official tour guide. Visit sacred
              stupas, the Bodhi tree, and ancient monasteries.
            </p>

            <dl
              className="hero-journey-details"
              aria-label="Your journey at a glance"
            >
              <div>
                <dt>The experience</dt>
                <dd>Sacred city &amp; local stories</dd>
              </div>
              <div>
                <dt>Your pace</dt>
                <dd>Private &amp; unhurried</dd>
              </div>
              <div>
                <dt>Your guide</dt>
                <dd>Local, English-speaking</dd>
              </div>
            </dl>

            <div className="hero-actions">
              <a
                className="button button-gold"
                href="/contact?journey=ancient-anuradhapura"
              >
                Plan your private tour
              </a>
              <a className="hero-text-link" href="#sacred-itinerary">
                See what is included <span>↓</span>
              </a>
            </div>

            <div className="hero-trust-line" aria-label="Tour highlights">
              <span>Official local guide</span>
              <span>Private pace</span>
              <span>English speaking</span>
            </div>
          </div>

          <HeroPhoto />
        </div>
      </section>

      <section
        className="experience-collage"
        aria-label="Anuradhapura journey preview"
      >
        <div className="shell experience-collage-grid">
          {journeyPhotos.map(({ src, alt, theme, caption, desktopWidth }, index) => (
            <PhotoCard
              key={src}
              src={src}
              alt={alt}
              className={`experience-collage-card collage-${theme}`}
              sizes={`(max-width: 620px) 33vw, (max-width: 890px) 88vw, ${desktopWidth}`}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>{caption}
            </PhotoCard>
          ))}
        </div>
      </section>

      {/* 2. Three distinct destination experiences */}
      <section id="tour-overview" className="tour-overview-section" aria-label="Destinations">
        <div className="shell destination-overview-grid">
          {destinationOverview.map((destination) => (
            <a
              className="destination-overview-card"
              href={destination.href}
              key={destination.href}
            >
              <Image
                src={destination.image}
                alt=""
                fill
                sizes="(max-width: 860px) 100vw, 33vw"
              />
              <div className="destination-card-shade" />
              <div className="destination-card-content">
                <span className="destination-card-name">{destination.title}</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* 3. Guide's Personal Welcome & Philosophy */}
      <section className="section guide-welcome-section">
        <div className="shell welcome-grid">
          <div>
            <p className="eyebrow">
              <span />A Personal Word From Your Guide
            </p>
            <h2>
              Discover the sacred city
              <br />
              <em>with an official guide.</em>
            </h2>
          </div>
          <div className="welcome-narrative">
            <p className="welcome-lead">
              Join me in Anuradhapura&apos;s sacred city. See Sri Maha Bodhi,
              the oldest documented planted tree, and Ruwanweliseya Stupa.
            </p>
            <p>
              Visit the alms hall, Isurumuniya Temple, Jetavanaramaya Stupa and
              Museum, the Royal Pleasure Gardens, and Vessagiriya Monastery Complex.
            </p>
            <p>
              Learn about Buddhism, Sri Lankan culture, and traditions still
              practised today.
            </p>
          </div>
        </div>

        <GuideHighlights items={guideHighlights} />
      </section>

      {/* Featured monuments within the wider ancient-city tour. */}
      <section
        id="sacred-itinerary"
        className="section sacred-itinerary-section"
      >
        <div className="shell">
          <div className="itinerary-header">
            <div>
              <h2>
                Sacred places.
                <br />
                <em>Stories that stay with you.</em>
              </h2>
            </div>
            <p className="itinerary-intro-copy">
              Explore seven sacred landmarks. Each stop includes a short story
              from your guide.
            </p>
          </div>

          <ItineraryGuide stops={sacredPlacesList.map(({ number, name }) => ({ number, name }))}>
          <div className="editorial-places-grid">
            {sacredPlacesList.map((place) => (
              <article
                id={`place-${place.number}`}
                className="editorial-place-card"
                key={place.number}
              >
                <div className="place-image-frame">
                  <Image
                    src={place.image}
                    alt={place.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                  <span className="place-badge-num">{place.number}</span>
                </div>
                <div className="place-details">
                  <span className="place-subhead">{place.subhead}</span>
                  <h3>{place.name}</h3>
                  <p className="place-story">{place.story}</p>
                  <div className="place-local-note">
                    <strong>Guide&apos;s Insight:</strong>
                    <span>“{place.localNote}”</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          </ItineraryGuide>

          <div className="itinerary-cta-banner">
            <div>
              <h3>Ready to experience the sacred city?</h3>
              <p>
                Private full-day or half-day tours shaped comfortably around
                your dates, pace, and interests.
              </p>
            </div>
            <a
              className="button button-gold"
              href="/contact?journey=ancient-anuradhapura"
            >
              Inquire about your tour dates
            </a>
          </div>
        </div>
      </section>

      {/* 5. Genuine Guest Experiences */}
      <section className="section reviews-section">
        <div className="shell">
          <div className="section-head-simple">
            <p className="eyebrow">
              <span />
              Traveller Stories
            </p>
            <h2>
              What travellers say about
              <br />
              <em>our private journeys.</em>
            </h2>
          </div>

          <div className="reviews-editorial-grid">
            {reviews.map((rev, idx) => (
              <figure className="review-card-item" key={idx}>
                <span className="review-quote-mark">“</span>
                <blockquote>{rev.quote}</blockquote>
                <figcaption>
                  <strong>{rev.name}</strong>
                  <span>{rev.place}</span>
                  <small>{rev.journey}</small>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Website Directory */}
      <section
        className="section page-directory"
        aria-labelledby="page-directory-title"
      >
        <div className="shell">
          <div className="page-directory-heading">
            <div>
              <p className="eyebrow eyebrow-light">
                <span />
                Explore More
              </p>
              <h2 id="page-directory-title">
                Plan every part
                <br />
                <em>of your visit.</em>
              </h2>
            </div>
            <p>
              From sacred monuments to recommended boutique stays and northern
              wilderness journeys.
            </p>
          </div>
          <div className="page-directory-grid">
            {pageDirectory.map((item) => (
              <a
                className="page-directory-card"
                href={item.href}
                key={item.href}
              >
                <div className="page-directory-image">
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 720px) 100vw, 50vw"
                  />
                </div>
                <div className="page-directory-copy">
                  <span>{item.number}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.copy}</p>
                  </div>
                  <strong aria-hidden="true" />
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <CtaStrip />
    </main>
  );
}
