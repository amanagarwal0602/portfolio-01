import { useEffect, useRef } from 'react';

// Clean minimalist leaf shapes drifting down softly — zero stars
export default function JungleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId;

    const colors = [
      'rgba(104, 148, 96, 0.34)',
      'rgba(74, 118, 72, 0.32)',
      'rgba(142, 168, 104, 0.28)',
      'rgba(186, 162, 106, 0.26)',
      'rgba(58, 94, 62, 0.34)',
    ];

    const createLeaves = () => {
      const count = width < 768 ? 16 : 26;
      return Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 7 + Math.random() * 11,
        vy: 0.28 + Math.random() * 0.42,
        swayAmp: 0.35 + Math.random() * 0.55,
        swaySpeed: 0.008 + Math.random() * 0.012,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.009,
        phase: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      }));
    };

    let leaves = createLeaves();
    let resizeTimer;

    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        leaves = createLeaves();
      }, 180);
    };

    const drawLeaf = (l) => {
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.angle);
      ctx.fillStyle = l.color;
      ctx.beginPath();
      // Pointed botanical leaf silhouette
      ctx.moveTo(0, -l.size);
      ctx.bezierCurveTo(l.size * 0.65, -l.size * 0.35, l.size * 0.6, l.size * 0.55, 0, l.size);
      ctx.bezierCurveTo(-l.size * 0.6, l.size * 0.55, -l.size * 0.65, -l.size * 0.35, 0, -l.size);
      ctx.fill();
      // Subtle center vein
      ctx.strokeStyle = 'rgba(241, 236, 225, 0.14)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(0, -l.size * 0.85);
      ctx.lineTo(0, l.size * 0.85);
      ctx.stroke();
      ctx.restore();
    };

    const render = (time) => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < leaves.length; i++) {
        const l = leaves[i];
        l.y += l.vy;
        l.x += Math.sin(time * l.swaySpeed * 0.12 + l.phase) * l.swayAmp;
        l.angle += l.spin;

        if (l.y > height + l.size * 2) {
          l.y = -l.size * 2;
          l.x = Math.random() * width;
        }
        if (l.x < -l.size * 2) l.x = width + l.size * 2;
        if (l.x > width + l.size * 2) l.x = -l.size * 2;

        drawLeaf(l);
      }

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
      {/* Subtle framing branches silhouetted in the background corners */}
      <svg
        className="jungle-branch jungle-branch-tl"
        viewBox="0 0 420 280"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M-10 35 C70 50, 130 95, 210 105 C265 112, 315 142, 370 165"
          stroke="rgba(124, 152, 114, 0.2)"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M85 62 C110 28, 145 14, 185 18"
          stroke="rgba(124, 152, 114, 0.16)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M175 102 C195 145, 215 180, 250 205"
          stroke="rgba(124, 152, 114, 0.15)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M275 128 C305 102, 338 92, 382 96"
          stroke="rgba(124, 152, 114, 0.14)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        {/* Leaf clusters along the branch */}
        <ellipse cx="140" cy="36" rx="14" ry="5" transform="rotate(-24 140 36)" fill="rgba(78, 118, 72, 0.28)" />
        <ellipse cx="182" cy="18" rx="13" ry="4.5" transform="rotate(-12 182 18)" fill="rgba(104, 144, 88, 0.24)" />
        <ellipse cx="222" cy="166" rx="15" ry="5.5" transform="rotate(38 222 166)" fill="rgba(68, 108, 66, 0.26)" />
        <ellipse cx="250" cy="204" rx="12" ry="4.5" transform="rotate(28 250 204)" fill="rgba(124, 158, 96, 0.22)" />
        <ellipse cx="330" cy="100" rx="14" ry="5" transform="rotate(-18 330 100)" fill="rgba(86, 126, 76, 0.24)" />
        <ellipse cx="372" cy="164" rx="13" ry="4.5" transform="rotate(20 372 164)" fill="rgba(168, 150, 98, 0.22)" />
      </svg>

      <svg
        className="jungle-branch jungle-branch-br"
        viewBox="0 0 420 260"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M430 220 C340 198, 285 162, 200 150 C140 142, 92 118, 42 98"
          stroke="rgba(124, 152, 114, 0.18)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M310 178 C292 212, 268 232, 228 242"
          stroke="rgba(124, 152, 114, 0.14)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M195 148 C178 106, 155 76, 118 58"
          stroke="rgba(124, 152, 114, 0.14)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <ellipse cx="272" cy="222" rx="14" ry="5" transform="rotate(-22 272 222)" fill="rgba(74, 112, 68, 0.26)" />
        <ellipse cx="152" cy="84" rx="14" ry="5" transform="rotate(42 152 84)" fill="rgba(96, 134, 82, 0.24)" />
        <ellipse cx="118" cy="58" rx="13" ry="4.5" transform="rotate(28 118 58)" fill="rgba(176, 154, 102, 0.2)" />
        <ellipse cx="44" cy="98" rx="14" ry="4.8" transform="rotate(14 44 98)" fill="rgba(78, 118, 72, 0.24)" />
      </svg>

      <canvas ref={canvasRef} className="jungle-canvas" aria-hidden="true" />
    </>
  );
}
