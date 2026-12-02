import { useCallback, useState } from 'react';
import Lightbox from './Lightbox.jsx';
import useReveal from '../hooks/useReveal.js';
import { galleryPhotos } from '../data/site.js';

export default function Gallery() {
  const revealRef = useReveal();
  const [selected, setSelected] = useState(null);

  const navigate = useCallback((direction) => {
    setSelected((current) => {
      if (current === null) return current;
      return (current + direction + galleryPhotos.length) % galleryPhotos.length;
    });
  }, []);

  return (
    <section className="section gallery reveal" id="gallery" ref={revealRef} aria-labelledby="gallery-title">
      <div className="container">
        <div className="section-head section-head--light">
          <div>
            <p className="kicker kicker--light">
              <span aria-hidden="true">✦</span>
              Inside Vera
            </p>
            <h2 id="gallery-title">Gallery</h2>
          </div>
          <p className="gallery__hint">Tap a photo to enlarge it.</p>
        </div>

        <div className="gallery__grid">
          {galleryPhotos.map((photo, index) => (
            <button
              className="photo-button"
              type="button"
              key={photo.src}
              style={{ '--photo-index': index }}
              onClick={() => setSelected(index)}
              aria-label={`Enlarge photo: ${photo.alt}`}
            >
              <img src={photo.src} alt={photo.alt} loading="lazy" />
              <span className="photo-button__icon" aria-hidden="true">
                ⤢
              </span>
            </button>
          ))}
        </div>
      </div>

      {selected !== null && (
        <Lightbox
          photos={galleryPhotos}
          index={selected}
          onClose={() => setSelected(null)}
          onNavigate={navigate}
        />
      )}
    </section>
  );
}
