import useReveal from '../hooks/useReveal.js';
import { cafe, mapEmbedUrl } from '../data/site.js';

const iconPaths = {
  clock:
    'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16Zm1-13h-2v6l5 3 1-1.7-4-2.3V7Z',
  pin:
    'M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5Z',
  phone:
    'M6.6 10.8a15.5 15.5 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1.1-.2 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.5 21 3 13.5 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.2 1.1L6.6 10.8Z',
  mail:
    'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm0 4.2V18h16V8.2l-8 5-8-5Zm1.4-2.2L12 10.8 18.6 6H5.4Z',
};

function DetailIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d={iconPaths[name]} />
    </svg>
  );
}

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

          <div className="map-card">
            <iframe
              src={mapEmbedUrl}
              title="Map to Vera Cafe"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a className="map-card__link" href={cafe.mapUrl} target="_blank" rel="noreferrer">
              Open in Google Maps ↗
            </a>
          </div>
        </div>

        <div className="visit__details">
          <h3>
            <DetailIcon name="clock" />
            Opening hours
          </h3>
          <p className="visit__hours">
            {cafe.hours.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>

          <address>
            <span>
              <DetailIcon name="pin" />
              {cafe.address}
            </span>
            <a href={cafe.phoneHref}>
              <DetailIcon name="phone" />
              {cafe.phone}
            </a>
            <a href={`mailto:${cafe.email}`}>
              <DetailIcon name="mail" />
              {cafe.email}
            </a>
          </address>
        </div>
      </div>
    </section>
  );
}
