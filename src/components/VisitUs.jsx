import useReveal from '../hooks/useReveal.js';
import { cafe } from '../data/site.js';

export default function VisitUs() {
  const revealRef = useReveal();

  return (
    <section className="section visit reveal" id="visit" ref={revealRef} aria-labelledby="visit-title">
      <div className="container visit__grid">
        <div className="visit__intro">
          <p className="kicker kicker--light">
            <span aria-hidden="true">✦</span>
            {cafe.location}
          </p>
          <h2 id="visit-title">Visit us</h2>
          <div className="visit__actions">
            <a className="btn btn--gold" href={cafe.mapUrl} target="_blank" rel="noreferrer">
              Get directions
            </a>
            <a className="btn btn--outline-dark" href={cafe.phoneHref}>
              Call us
            </a>
          </div>

          <a className="map-card" href={cafe.mapUrl} target="_blank" rel="noreferrer">
            <span className="map-card__pin" aria-hidden="true" />
            <span className="map-card__place">{cafe.location}</span>
            <span className="map-card__link">Open in Google Maps ↗</span>
          </a>
        </div>

        <div className="visit__details">
          <h3>Opening hours</h3>
          <p className="visit__hours">
            {cafe.hours.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>

          <address>
            <span>{cafe.location}</span>
            <a href={cafe.phoneHref}>{cafe.phone}</a>
            <a href={`mailto:${cafe.email}`}>{cafe.email}</a>
          </address>
        </div>
      </div>
    </section>
  );
}
