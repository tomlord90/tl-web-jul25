import { useEffect, useRef } from 'react';

// The arrow slides over the scene and its contents slide back by the same
// amount, so only the cut edge moves. It drifts slowly, leans towards the
// mouse and jumps a little when the theme changes.
export default function useDriftingArrow({ hero, arrow, edge, inner, theme }) {
  const nudgedAt = useRef(null);
  const lastTheme = useRef(theme);

  useEffect(() => {
    if (lastTheme.current !== theme) nudgedAt.current = performance.now();
    lastTheme.current = theme;
  }, [theme]);

  useEffect(() => {
    const el = hero.current;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const start = performance.now();
    let visible = true;
    let raf = 0;
    let x = 0;
    let y = 0;
    let mouseX = 0;
    let mouseY = 0;

    const place = (dx, dy) => {
      const moved = `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0)`;
      arrow.current.style.transform = moved;
      edge.current.style.transform = moved;
      inner.current.style.transform = `translate3d(${(-dx).toFixed(2)}px, ${(-dy).toFixed(2)}px, 0)`;
    };

    const frame = (now) => {
      raf = 0;
      if (still.matches) {
        place(0, 0);
        return;
      }
      const t = (now - start) / 1000;
      const scale = Math.min(el.clientWidth, el.clientHeight) / 900;
      const drift = Math.min(Math.max(t - 1.5, 0) / 2, 1);
      const nudge = nudgedAt.current === null ? 0 : Math.min(1, Math.max(0, 1 - (now - nudgedAt.current) / 220));
      x += (mouseX - x) * 0.06;
      y += (mouseY - y) * 0.06;
      place(
        (Math.sin(t * 0.55 - 0.8) * 26 * drift + x * 44 + nudge * 10) * scale,
        (Math.sin(t * 0.41 - 0.6) * 18 * drift + y * 30 + nudge * 14) * scale,
      );
      if (visible) raf = requestAnimationFrame(frame);
    };
    const run = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return;
      mouseX = (e.clientX / el.clientWidth) * 2 - 1;
      mouseY = (e.clientY / el.clientHeight) * 2 - 1;
    };
    const onLeave = () => {
      mouseX = 0;
      mouseY = 0;
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) run();
    });

    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerleave', onLeave);
    still.addEventListener('change', run);
    observer.observe(el);
    run();

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      still.removeEventListener('change', run);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [hero, arrow, edge, inner]);
}
