import { useCallback, useEffect, useRef, useState } from 'react';
import { ambienceUrl } from '../data/site.js';

const TARGET_VOLUME = 0.28;

export default function AmbientSound() {
  const audioRef = useRef(null);
  const runRef = useRef(0);
  const playingRef = useRef(false);
  const [enabled, setEnabled] = useState(false);

  const start = useCallback(async () => {
    if (playingRef.current) return;
    const audio = audioRef.current;
    if (!audio) return;

    const run = ++runRef.current;

    try {
      audio.volume = TARGET_VOLUME;
      await audio.play();
      if (run !== runRef.current) {
        audio.pause();
        return;
      }
      playingRef.current = true;
      setEnabled(true);
    } catch {
      setEnabled(false);
    }
  }, []);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    runRef.current += 1;
    playingRef.current = false;
    setEnabled(false);
    audio.pause();
    audio.volume = 0;
  }, []);

  useEffect(() => {
    const arm = (event) => {
      if (event.target instanceof Element && event.target.closest('.sound-toggle')) return;
      start();
    };

    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio || !playingRef.current) return;
      if (document.hidden) audio.pause();
      else audio.play().catch(() => {});
    };

    window.addEventListener('pointerdown', arm, { once: true });
    window.addEventListener('keydown', arm, { once: true });
    window.addEventListener('touchstart', arm, { once: true, passive: true });
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.removeEventListener('pointerdown', arm);
      window.removeEventListener('keydown', arm);
      window.removeEventListener('touchstart', arm);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [start]);

  useEffect(
    () => () => {
      audioRef.current?.pause();
    },
    [],
  );

  return (
    <>
      <audio ref={audioRef} src={ambienceUrl} loop preload="none" />
      <button
        className={`sound-toggle${enabled ? ' is-on' : ''}`}
        type="button"
        aria-pressed={enabled}
        aria-label={enabled ? 'Turn ambient sound off' : 'Turn ambient sound on'}
        onClick={() => (playingRef.current ? stop() : start())}
      >
        <span className="sound-toggle__bars" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span>{enabled ? 'Sound on' : 'Sound off'}</span>
      </button>
    </>
  );
}
