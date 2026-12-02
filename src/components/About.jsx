import useReveal from '../hooks/useReveal.js';
import { aboutPhoto } from '../data/site.js';

export default function About() {
  const revealRef = useReveal();

  return (
    <section className="section about reveal" id="about" ref={revealRef} aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__copy">
          <p className="kicker">
            <span aria-hidden="true">✦</span>
            Inside Vera
          </p>
          <h2 id="about-title">A seat by the fire</h2>
          <p>
            The room has teal walls, wooden tables, and a fireplace. Shelves hold small figures.
          </p>
        </div>
        <div className="about__photo">
          <img src={aboutPhoto.src} alt={aboutPhoto.alt} loading="lazy" />
        </div>
      </div>
    </section>
  );
}
