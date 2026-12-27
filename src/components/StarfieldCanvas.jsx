import { useEffect, useRef } from 'react';

export default function StarfieldCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId;

    // Realistic star temperature colors: blue-white, pure white, warm yellow-white, faint amber
    const temps = ['#cfe0ff', '#eef4ff', '#ffffff', '#fff3dc', '#ffdcb4'];

    const createStars = () => {
      const isMobile = width < 768;
      const count = isMobile ? 95 : Math.min(180, Math.floor((width * height) / 8500));

      return Array.from({ length: count }, (_, i) => {
        // Concentrate ~42% of stars gently along a diagonal Milky Way band
        const inBand = i < count * 0.42;
        let x;
        let y;
        if (inBand) {
          const t = Math.random();
          const spread = (Math.random() - 0.5) * 0.34;
          x = t * width;
          y = ((0.18 + t * 0.64 + spread) % 1 + 1) % 1 * height;
        } else {
          x = Math.random() * width;
          y = Math.random() * height;
        }

        const mag = Math.random();
        const isBright = mag > 0.9;
        return {
          x,
          y,
          r: isBright ? 1.35 + Math.random() * 0.7 : 0.35 + mag * 0.85,
          baseAlpha: isBright ? 0.65 + Math.random() * 0.3 : 0.16 + mag * 0.48,
          speed: 0.45 + Math.random() * 1.1,
          phase: Math.random() * Math.PI * 2,
          depth: 0.05 + mag * 0.18,
          color: temps[Math.floor(Math.random() * temps.length)],
          isBright,
        };
      });
    };

    let stars = createStars();
    let resizeTimer;

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        stars = createStars();
      }, 180);
    };

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);
      const scrollY = window.scrollY;
      const t = time * 0.0011;

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const py = ((s.y - scrollY * s.depth) % height + height) % height;
        const twinkle = 0.62 + Math.sin(t * s.speed + s.phase) * 0.38;
        const alpha = s.baseAlpha * twinkle;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, py, s.r, 0, 6.28318);
        ctx.fill();

        // Delicate halo only on a few brightest stars
        if (s.isBright) {
          ctx.globalAlpha = alpha * 0.22;
          ctx.beginPath();
          ctx.arc(s.x, py, s.r * 3.1, 0, 6.28318);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(render);
    };

    window.addEventListener('resize', handleResize, { passive: true });
    animId = requestAnimationFrame(render);

    return () => {
      clearTimeout(resizeTimer);
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      <div className="galaxy-milkyway" aria-hidden="true" />
      <canvas ref={canvasRef} className="starfield-canvas" aria-hidden="true" />
    </>
  );
}
