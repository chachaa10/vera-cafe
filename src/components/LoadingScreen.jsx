import { useEffect, useState } from 'react';
import { cafe, imageUrl } from '../data/site.js';

export const INTRO_KEY = 'vera-cafe-intro-seen';

export default function LoadingScreen({ onDone }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let exitTimer;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minimum = reduceMotion ? 320 : 2500;

    const hero = new Image();
    hero.src = imageUrl('hero.webp');
    const heroReady = hero.decode
      ? hero.decode().catch(() => {})
      : new Promise((resolve) => {
          hero.onload = resolve;
          hero.onerror = resolve;
        });

    Promise.all([heroReady, new Promise((resolve) => setTimeout(resolve, minimum))]).then(() => {
      if (cancelled) return;
      setLeaving(true);
      exitTimer = setTimeout(() => {
        if (!cancelled) onDone();
      }, reduceMotion ? 200 : 850);
    });

    return () => {
      cancelled = true;
      clearTimeout(exitTimer);
    };
  }, [onDone]);

  return (
    <div
      className={`intro${leaving ? ' is-leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Loading Vera Cafe"
    >
      <div className="intro__inner">
        <div className="intro__crest">
          <img src={imageUrl('logo.png')} alt="Vera Cafe monogram" />
        </div>
        <p className="intro__eyebrow">Welcome to</p>
        <p className="intro__name">{cafe.name}</p>
        <p className="intro__tagline">{cafe.tagline}</p>
        <div className="intro__bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </div>
  );
}
