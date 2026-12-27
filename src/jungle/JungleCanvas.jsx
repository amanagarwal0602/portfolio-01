import { useEffect, useRef } from 'react';

export default function JungleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId;

    const createFireflies = () => {
      const count = width < 768 ? 28 : 48;
      return Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.8 + Math.random() * 1.4,
        baseAlpha: 0.16 + Math.random() * 0.42,
        speedX: (Math.random() - 0.5) * 0.18,
        speedY: -0.06 - Math.random() * 0.14,
        phase: Math.random() * Math.PI * 2,
        pulse: 0.6 + Math.random() * 1.1,
        color: i % 3 === 0 ? '#a8c6a2' : '#d8ba7c',
      }));
    };

    let fireflies = createFireflies();
    let resizeTimer;

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        fireflies = createFireflies();
      }, 180);
    };

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);
      const t = time * 0.0012;

      for (let i = 0; i < fireflies.length; i++) {
        const f = fireflies[i];
        f.x = (f.x + f.speedX + width) % width;
        f.y = (f.y + f.speedY + height) % height;

        const glow = 0.45 + Math.sin(t * f.pulse + f.phase) * 0.55;
        ctx.globalAlpha = f.baseAlpha * glow;
        ctx.fillStyle = f.color;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, 6.28318);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', onResize, { passive: true });
    animId = requestAnimationFrame(render);

    return () => {
      clearTimeout(resizeTimer);
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <>
      <div className="jungle-canopy-bg" aria-hidden="true" />
      <canvas ref={canvasRef} className="jungle-canvas" aria-hidden="true" />
    </>
  );
}
