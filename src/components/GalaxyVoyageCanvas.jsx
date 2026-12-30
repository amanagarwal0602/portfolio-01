import { useEffect, useRef } from 'react';

export default function GalaxyVoyageCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let animId = 0;

    const colors = ['#f8fafc', '#dbeafe', '#fef3c7', '#c4b5fd', '#bae6fd'];

    const makeStars = () => {
      const count = width < 768 ? 55 : Math.min(115, Math.floor((width * height) / 11500));
      return Array.from({ length: count }, () => {
        const depth = 0.15 + Math.random() * 0.85;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: depth > 0.88 ? 1.5 + Math.random() * 0.7 : 0.45 + depth * 0.9,
          depth,
          baseAlpha: 0.25 + depth * 0.65,
          phase: Math.random() * Math.PI * 2,
          speed: 0.6 + Math.random() * 1.1,
          color: colors[Math.floor(Math.random() * colors.length)],
        };
      });
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = makeStars();
    };

    let stars = makeStars();
    resize();

    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let resizeTimer = 0;

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(resize, 160);
    };

    const onScroll = () => {
      const cur = window.scrollY;
      const delta = cur - lastScrollY;
      lastScrollY = cur;
      scrollVelocity = Math.max(-45, Math.min(45, scrollVelocity + delta * 0.25));
    };

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      const t = now * 0.001;
      const warp = prefersReduced ? 0 : Math.min(1, Math.abs(scrollVelocity) / 28);
      const dir = scrollVelocity >= 0 ? 1 : -1;

      if (!prefersReduced) {
        scrollVelocity *= 0.88;
        if (Math.abs(scrollVelocity) < 0.05) scrollVelocity = 0;
      }

      const scrollOffset = lastScrollY;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const py = ((s.y - scrollOffset * s.depth * 0.22) % height + height) % height;
        const alpha = prefersReduced
          ? s.baseAlpha
          : s.baseAlpha * (0.68 + Math.sin(t * s.speed + s.phase) * 0.32);

        ctx.globalAlpha = alpha;

        if (warp > 0.14) {
          const len = (5 + s.depth * 26) * warp;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.r * 0.9;
          ctx.beginPath();
          ctx.moveTo(s.x, py);
          ctx.lineTo(s.x, py - len * dir);
          ctx.stroke();
        } else {
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(s.x, py, s.r, 0, 6.28318);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    animId = window.requestAnimationFrame(render);

    return () => {
      clearTimeout(resizeTimer);
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="vg-bg" aria-hidden="true">
      <div className="vg-nebula-static" />
      <canvas ref={canvasRef} className="vg-canvas" />
    </div>
  );
}
