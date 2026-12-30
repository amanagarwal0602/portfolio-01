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

    // Subtle crisp star palette matching realistic deep-space photography
    const tints = ['#ffffff', '#eef4ff', '#d8e7ff', '#fff4dc', '#d5ffe9'];

    const makeStars = () => {
      const count = width < 768 ? 70 : Math.min(145, Math.floor((width * height) / 9000));
      return Array.from({ length: count }, () => {
        const z = Math.random();
        const bright = z > 0.92;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: bright ? 1.45 + Math.random() * 0.55 : 0.35 + z * 0.85,
          z: 0.12 + z * 0.88,
          alpha: bright ? 0.72 + Math.random() * 0.25 : 0.22 + z * 0.52,
          phase: Math.random() * Math.PI * 2,
          speed: 0.5 + Math.random() * 1.1,
          color: tints[Math.floor(Math.random() * tints.length)],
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

    let lastY = window.scrollY;
    let vel = 0;
    let timer = 0;

    const onResize = () => {
      clearTimeout(timer);
      timer = window.setTimeout(resize, 160);
    };

    const onScroll = () => {
      const y = window.scrollY;
      vel = Math.max(-42, Math.min(42, vel + (y - lastY) * 0.22));
      lastY = y;
    };

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);
      const t = now * 0.001;
      const warp = prefersReduced ? 0 : Math.min(1, Math.abs(vel) / 30);

      if (!prefersReduced) {
        vel *= 0.9;
        if (Math.abs(vel) < 0.05) vel = 0;
      }

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        // Gentle horizontal + vertical parallax as user scrolls through planets
        const px = ((s.x - lastY * s.z * 0.16) % width + width) % width;
        const py = ((s.y - lastY * s.z * 0.08) % height + height) % height;
        const a = prefersReduced
          ? s.alpha
          : s.alpha * (0.72 + Math.sin(t * s.speed + s.phase) * 0.28);

        ctx.globalAlpha = a;

        if (warp > 0.22) {
          const streak = (4 + s.z * 20) * warp;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.r * 0.85;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px + streak * (vel >= 0 ? 1 : -1), py);
          ctx.stroke();
        } else {
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, 6.28318);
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
      clearTimeout(timer);
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="cw-starfield" aria-hidden="true" />;
}
