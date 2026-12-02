import { useEffect, useRef } from 'react';

// Inspired by Gabriel Cojea's "Custom Cursor - Circle Follows The Mouse Pointer" (CodePen jOWRBrL).

const SPEED = 0.45;
const MAX_SQUEEZE = 0.15;
const ACCELERATOR = 800;

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const circleRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const circle = circleRef.current;
    if (!cursor || !circle) return undefined;

    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduceMotion) return undefined;

    document.body.classList.add('has-velocity-cursor');

    const mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const pos = { x: mouse.x, y: mouse.y };
    let frame = 0;

    const tick = () => {
      const diffX = mouse.x - pos.x;
      const diffY = mouse.y - pos.y;
      const distance = Math.hypot(diffX, diffY);
      const angle = (Math.atan2(diffY, diffX) * 180) / Math.PI;
      const squeeze = Math.min(distance / ACCELERATOR, MAX_SQUEEZE);

      pos.x += diffX * SPEED;
      pos.y += diffY * SPEED;

      cursor.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      circle.style.transform =
        `translate(-50%, -50%) rotate(${angle}deg) scale(${1 + squeeze}, ${1 - squeeze})`;

      frame = requestAnimationFrame(tick);
    };

    const onMove = (event) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      cursor.classList.add('is-visible');
    };

    const onOver = (event) => {
      const target = event.target instanceof Element
        ? event.target.closest('a, button, input, textarea, select, [role="button"]')
        : null;
      cursor.classList.toggle('is-hover', Boolean(target));
    };

    const onDown = () => cursor.classList.add('is-down');
    const onUp = () => cursor.classList.remove('is-down');
    const hide = () => cursor.classList.remove('is-visible');

    frame = requestAnimationFrame(tick);

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onOver, { passive: true });
    window.addEventListener('pointerdown', onDown, { passive: true });
    window.addEventListener('pointerup', onUp, { passive: true });
    document.addEventListener('mouseleave', hide);
    window.addEventListener('blur', hide);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.removeEventListener('mouseleave', hide);
      window.removeEventListener('blur', hide);
      document.body.classList.remove('has-velocity-cursor');
    };
  }, []);

  return (
    <div className="velocity-cursor" ref={cursorRef} aria-hidden="true">
      <div className="velocity-cursor__circle" ref={circleRef} />
      <div className="velocity-cursor__dot" />
    </div>
  );
}
