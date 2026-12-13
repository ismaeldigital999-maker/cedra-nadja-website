import { useEffect } from 'react';

export function SilkBackdrop() {
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    let rafId = 0;
    let targetX = 52;
    let targetY = 34;
    let currentX = 52;
    let currentY = 34;
    let scrollY = window.scrollY;

    const root = document.documentElement;

    const updateVars = () => {
      currentX += (targetX - currentX) * 0.12;
      currentY += (targetY - currentY) * 0.12;
      root.style.setProperty('--silk-x', `${currentX.toFixed(2)}%`);
      root.style.setProperty('--silk-y', `${currentY.toFixed(2)}%`);
      root.style.setProperty('--silk-scroll', `${scrollY.toFixed(1)}px`);

      if (Math.abs(targetX - currentX) > 0.08 || Math.abs(targetY - currentY) > 0.08) {
        rafId = window.requestAnimationFrame(updateVars);
      } else {
        rafId = 0;
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateVars);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / Math.max(window.innerWidth, 1)) * 100;
      targetY = (e.clientY / Math.max(window.innerHeight, 1)) * 100;
      scheduleUpdate();
    };

    const onScroll = () => {
      scrollY = window.scrollY;
      targetY = 28 + ((scrollY % 900) / 900) * 40;
      scheduleUpdate();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none silk-canvas"
    >
      {/* Draped satin fold layer */}
      <div className="absolute -inset-24 silk-folds opacity-90" />
      {/* Slow reactive specular light sheen */}
      <div className="absolute inset-0 silk-sheen-band" />
      {/* Subtle warm oxblood vignette ensuring high readability for ivory text */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 35%, rgba(28, 4, 8, 0.56) 100%)',
        }}
      />
    </div>
  );
}
