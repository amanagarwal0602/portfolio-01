import { useEffect, useRef } from 'react';

export default function GalaxyVoyageCanvas({ isWarping = false, accentColor = '#d4af7f' }) {
  const canvasRef = useRef(null);
  const warpRef = useRef(isWarping ? 1 : 0);
  const targetWarpRef = useRef(isWarping ? 1 : 0);
  const accentRef = useRef(accentColor);

  useEffect(() => {
    targetWarpRef.current = isWarping ? 1 : 0;
  }, [isWarping]);

  useEffect(() => {
    accentRef.current = accentColor;
  }, [accentColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let animId;

    const palette = ['#dbeafe', '#f8fafc', '#fef3c7', '#c4b5fd', '#a5f3fc', '#fbcfe8'];

    const createStars = () => {
      const count = width < 768 ? 110 : Math.min(240, Math.floor((width * height) / 5600));
      return Array.from({ length: count }, () => {
        const z = Math.random();
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: z > 0.88 ? 1.5 + Math.random() * 1.1 : 0.4 + z * 1.05,
          z,
          baseAlpha: 0.25 + z * 0.65,
          twinkleSpeed: 0.6 + Math.random() * 1.8,
          phase: Math.random() * Math.PI * 2,
          color: palette[Math.floor(Math.random() * palette.length)],
        };
      });
    };

    const createWarpStreaks = () =>
      Array.from({ length: 65 }, () => {
        const angle = Math.random() * Math.PI * 2;
        const dist = 40 + Math.random() * Math.max(width, height) * 0.55;
        return {
          angle,
          dist,
          speed: 14 + Math.random() * 24,
          len: 35 + Math.random() * 110,
          color: palette[Math.floor(Math.random() * palette.length)],
        };
      });

    let stars = createStars();
    const streaks = createWarpStreaks();
    let shootingStar = null;
    let nextShootAt = performance.now() + 2600;
    let resizeTimer;

    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        stars = createStars();
      }, 150);
    };

    const render = (now) => {
      ctx.clearRect(0, 0, width, height);

      // Smoothly ease warp intensity
      warpRef.current += (targetWarpRef.current - warpRef.current) * 0.085;
      const warp = warpRef.current;
      const t = now * 0.001;
      const cx = width * 0.5;
      const cy = height * 0.48;

      // Drifting twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x -= (0.04 + s.z * 0.14) * (1 + warp * 8);
        if (s.x < -10) s.x = width + 10;

        const twinkle = 0.6 + Math.sin(t * s.twinkleSpeed + s.phase) * 0.4;
        const alpha = s.baseAlpha * twinkle;

        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;

        if (warp > 0.08) {
          const streakLen = (6 + s.z * 28) * warp;
          ctx.strokeStyle = s.color;
          ctx.lineWidth = s.r * 0.9;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x + streakLen, s.y);
          ctx.stroke();
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();

          if (s.r > 1.7) {
            ctx.globalAlpha = alpha * 0.24;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r * 3.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      // Hyperspace radial streaks during planet jumps
      if (warp > 0.06) {
        const maxR = Math.hypot(width, height) * 0.65;
        ctx.lineCap = 'round';
        for (let i = 0; i < streaks.length; i++) {
          const st = streaks[i];
          st.dist += st.speed * (0.4 + warp * 1.4);
          if (st.dist > maxR) {
            st.dist = 30 + Math.random() * 60;
            st.angle = Math.random() * Math.PI * 2;
          }
          const x1 = cx + Math.cos(st.angle) * st.dist;
          const y1 = cy + Math.sin(st.angle) * st.dist;
          const x2 = cx + Math.cos(st.angle) * (st.dist + st.len * warp);
          const y2 = cy + Math.sin(st.angle) * (st.dist + st.len * warp);

          ctx.globalAlpha = Math.min(0.85, warp * 0.72);
          ctx.strokeStyle = i % 5 === 0 ? accentRef.current : st.color;
          ctx.lineWidth = i % 4 === 0 ? 2 : 1.1;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }
      }

      // Occasional fantasy shooting star
      if (!shootingStar && now > nextShootAt && warp < 0.2) {
        shootingStar = {
          x: Math.random() * width * 0.7 + width * 0.1,
          y: Math.random() * height * 0.35,
          vx: 8 + Math.random() * 5,
          vy: 3.5 + Math.random() * 3,
          life: 1,
          color: palette[Math.floor(Math.random() * palette.length)],
        };
      }

      if (shootingStar) {
        const ss = shootingStar;
        ss.x += ss.vx;
        ss.y += ss.vy;
        ss.life -= 0.018;

        const grad = ctx.createLinearGradient(ss.x, ss.y, ss.x - ss.vx * 11, ss.y - ss.vy * 11);
        grad.addColorStop(0, ss.color);
        grad.addColorStop(1, 'transparent');

        ctx.globalAlpha = Math.max(0, ss.life * 0.85);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(ss.x, ss.y);
        ctx.lineTo(ss.x - ss.vx * 11, ss.y - ss.vy * 11);
        ctx.stroke();

        if (ss.life <= 0 || ss.x > width + 100 || ss.y > height + 100) {
          shootingStar = null;
          nextShootAt = now + 4500 + Math.random() * 5000;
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
    <div className="voyage-bg" aria-hidden="true">
      <div
        className="voyage-nebula-glow"
        style={{ '--nebula-accent': accentColor }}
      />
      <div className="voyage-nebula-band" />
      <canvas ref={canvasRef} className="voyage-starfield" />
    </div>
  );
}
