import { useEffect, useRef } from 'react';

export default function Lightbox({ photos, index, onClose, onNavigate }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
    return () => {
      if (dialog?.open) dialog.close();
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    const handleKeyDown = (event) => {
      if (event.key === 'ArrowRight') onNavigate(1);
      if (event.key === 'ArrowLeft') onNavigate(-1);
    };
    dialog?.addEventListener('keydown', handleKeyDown);
    return () => dialog?.removeEventListener('keydown', handleKeyDown);
  }, [onNavigate]);

  const photo = photos[index];

  return (
    <dialog
      className="lightbox"
      ref={dialogRef}
      aria-label="Enlarged cafe photo"
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <img src={photo.src} alt={photo.alt} />
      <div className="lightbox__bar">
        <span className="lightbox__caption">{photo.alt}</span>
        <div className="lightbox__actions">
          <button type="button" aria-label="Previous photo" onClick={() => onNavigate(-1)}>
            ←
          </button>
          <button type="button" aria-label="Next photo" onClick={() => onNavigate(1)}>
            →
          </button>
          <button type="button" className="lightbox__close" onClick={onClose} autoFocus>
            Close
          </button>
        </div>
      </div>
    </dialog>
  );
}
