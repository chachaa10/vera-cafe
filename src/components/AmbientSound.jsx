import { useCallback, useEffect, useRef, useState } from 'react';
import { backgroundMusic } from '../data/site.js';

const TARGET_VOLUME = 0.35;

export default function AmbientSound() {
  const audioRef = useRef(null);
  const runRef = useRef(0);
  const playingRef = useRef(false);
  const [enabled, setEnabled] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);

  const play = useCallback(async () => {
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

  const start = useCallback(() => {
    if (playingRef.current) return;
    play();
  }, [play]);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    runRef.current += 1;
    playingRef.current = false;
    setEnabled(false);
    audio.pause();
  }, []);

  const advanceTrack = useCallback(() => {
    if (!playingRef.current) return;
    setTrackIndex((current) => (current + 1) % backgroundMusic.length);
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !playingRef.current) return;

    audio.load();
    audio.currentTime = 0;
    audio.volume = TARGET_VOLUME;
    play();
  }, [trackIndex, play]);

  useEffect(() => {
    const arm = (event) => {
      if (event.target instanceof Element && event.target.closest('.sound-toggle')) return;
      start();
    };

    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio || !playingRef.current) return;
      if (document.hidden) audio.pause();
      else play();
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
  }, [start, play]);

  useEffect(
    () => () => {
      audioRef.current?.pause();
    },
    [],
  );

  return (
    <>
      <audio
        ref={audioRef}
        src={backgroundMusic[trackIndex]}
        preload="none"
        onEnded={advanceTrack}
      />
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
