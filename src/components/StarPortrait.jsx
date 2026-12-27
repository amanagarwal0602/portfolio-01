import { useEffect, useRef } from 'react';
import starPortrait from '../assets/amit-star-portrait.jpg';

export default function StarPortrait({ size = 380 }) {
  const rimCanvasRef = useRef(null);

  useEffect(() => {
    const canvas = rimCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    // Subtle twinkling stars drifting gently around the outer cosmic aura
    const auraStars = Array.from({ length: 34 }, (_, i) => {
      const angle = (i / 34) * Math.PI * 2 + Math.random() * 0.2;
      const dist = size * (0.36 + Math.random() * 0.13);
      return {
        x: size / 2 + Math.cos(angle) * dist,
        y: size / 2 + Math.sin(angle) * dist,
        r: 0.45 + Math.random() * 1.1,
        baseAlpha: 0.22 + Math.random() * 0.6,
        speed: 0.55 + Math.random() * 1.25,
        phase: Math.random() * Math.PI * 2,
        color: i % 4 === 0 ? '#ffe7c2' : i % 3 === 0 ? '#cfe0ff' : '#ffffff',
      };
    });

    let animId;
    const draw = (time) => {
      ctx.clearRect(0, 0, size, size);
      const t = time * 0.0012;

      for (let i = 0; i < auraStars.length; i++) {
        const s = auraStars[i];
        const twinkle = 0.58 + Math.sin(t * s.speed + s.phase) * 0.42;
        ctx.globalAlpha = s.baseAlpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, 6.28318);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animId);
  }, [size]);

  return (
    <div
      className="stardust-portrait-shell"
      aria-label="Photorealistic stardust portrait of Amit Agarwal"
    >
      <img
        src={starPortrait}
        alt="Amit Agarwal formed out of stars and stardust"
        className="stardust-portrait-img"
      />
      <canvas
        ref={rimCanvasRef}
        className="stardust-aura-canvas"
        aria-hidden="true"
      />
    </div>
  );
}
