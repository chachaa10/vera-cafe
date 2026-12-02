import useReveal from '../hooks/useReveal.js';
import { featuredItems, imageUrl } from '../data/site.js';

export default function FeaturedMenu() {
  const revealRef = useReveal();

  return (
    <section className="section featured reveal" id="featured" ref={revealRef} aria-labelledby="featured-title">
      <div className="container">
        <div className="section-head section-head--light">
          <div>
            <p className="kicker kicker--light">
              <span aria-hidden="true">✦</span>
              From the menu
            </p>
            <h2 id="featured-title">Featured menu</h2>
          </div>
          <a className="text-link" href="#menu">
            View full menu <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="featured__grid">
          {featuredItems.map((item, index) => (
            <article
              className="feature-card"
              key={item.name}
              style={{ '--card-index': index }}
            >
              <div className="feature-card__image">
                <img src={imageUrl(item.image)} alt={item.imageAlt} loading="lazy" />
              </div>
              <div className="feature-card__body">
                <div className="feature-card__top">
                  <h3>{item.name}</h3>
                  {item.price && <span className="feature-card__price">{item.price}</span>}
                </div>
                {item.description && <p>{item.description}</p>}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
