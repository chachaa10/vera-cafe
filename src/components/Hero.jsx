import FireflyField from './FireflyField.jsx';
import { cafe, heroPhoto } from '../data/site.js';

export default function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__media">
        <img src={heroPhoto.src} alt={heroPhoto.alt} fetchPriority="high" />
      </div>
      <FireflyField />

      <div className="hero__copy container">
        <p className="kicker kicker--light">
          <span aria-hidden="true">✦</span>
          {cafe.location}
        </p>
        <h1 id="hero-title">{cafe.name}</h1>
        <p className="hero__tagline">{cafe.tagline}</p>
        <div className="hero__actions">
          <a className="btn btn--gold" href={cafe.mapUrl} target="_blank" rel="noreferrer">
            Get directions
          </a>
          <a className="btn btn--outline-light" href="#menu">
            Explore the menu
          </a>
        </div>
      </div>

      <a className="hero__scroll" href="#featured" aria-label="Scroll to featured menu">
        <span aria-hidden="true" />
      </a>
    </section>
  );
}
