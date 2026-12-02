import { useEffect, useRef } from 'react';

export default function Lightbox({ photos, index, onClose, onNavigate }) {
  const panelRef = useRef(null);
  const closeRef = useRef(onClose);
  const navigateRef = useRef(onNavigate);

  closeRef.current = onClose;
  navigateRef.current = onNavigate;

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    panelRef.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') closeRef.current();
      if (event.key === 'ArrowRight') navigateRef.current(1);
      if (event.key === 'ArrowLeft') navigateRef.current(-1);
    };

    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const photo = photos[index];

  return (
    <div
      className="lightbox-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget) closeRef.current();
      }}
    >
      <div
        className="lightbox"
        role="dialog"
        aria-modal="true"
        aria-label="Enlarged cafe photo"
        tabIndex={-1}
        ref={panelRef}
      >
        <img src={photo.src} alt={photo.alt} />
        <div className="lightbox__bar">
          <span className="lightbox__caption">{photo.alt}</span>
          <div className="lightbox__actions">
            <button type="button" aria-label="Previous photo" onClick={() => navigateRef.current(-1)}>
              ←
            </button>
            <button type="button" aria-label="Next photo" onClick={() => navigateRef.current(1)}>
              →
            </button>
            <button type="button" className="lightbox__close" onClick={() => closeRef.current()} autoFocus>
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
