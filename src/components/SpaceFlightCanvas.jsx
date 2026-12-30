import { useEffect, useRef } from 'react';

// Generates a natural logarithmic-spiral galaxy made of 260 tiny stars & dust specks
function createSpiralGalaxyPoints() {
  const pts = [];
  const arms = 2;
  for (let i = 0; i < 260; i++) {
    const arm = i % arms;
    const t = Math.pow(Math.random(), 0.72); // denser near core
    const radius = t * 1.0;
    const spin = t * 4.2 + arm * Math.PI;
    const spread = (Math.random() - 0.5) * (0.28 + t * 0.55);
    const angle = spin + spread;
    pts.push({
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius * 0.44, // tilted ellipse
      r: (1 - t * 0.6) * (0.6 + Math.random() * 1.5),
      alpha: (1 - t * 0.72) * (0.3 + Math.random() * 0.65),
      color:
        t < 0.2
          ? '#fff6dc'
          : t < 0.55
            ? i % 3 === 0
              ? '#fde68a'
              : '#c4b5fd'
            : '#7dd3fc',
    });
  }
  return pts;
}

// Generates organic faceted micro-asteroids (soft dark silhouettes, no comic borders)
function createAsteroids() {
  return Array.from({ length: 10 }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const verts = 7 + (i % 3);
    const shape = Array.from({ length: verts }, (_, v) => {
      const a = (v / verts) * Math.PI * 2;
      const rad = 0.68 + ((Math.sin(i * 13.7 + v * 5.3) + 1) * 0.5) * 0.42;
      return { x: Math.cos(a) * rad, y: Math.sin(a) * rad };
    });
    return {
      x: side * (0.26 + Math.random() * 0.95),
      y: (Math.random() - 0.5) * 1.1,
      z: 0.25 + (i / 10) * 1.3,
      size: 10 + Math.random() * 24,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.012,
      shape,
    };
  });
}

function drawDistantPlanet(ctx, x, y, r, light, mid, dark, hasRing) {
  ctx.save();
  ctx.translate(x, y);

  // Faint atmospheric glow
  const halo = ctx.createRadialGradient(0, 0, r * 0.7, 0, 0, r * 1.65);
  halo.addColorStop(0, `${light}2e`);
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.65, 0, Math.PI * 2);
  ctx.fill();

  if (hasRing) {
    ctx.save();
    ctx.rotate(-0.26);
    ctx.strokeStyle = `${light}55`;
    ctx.lineWidth = Math.max(1, r * 0.035);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.75, r * 0.42, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  const body = ctx.createRadialGradient(-r * 0.34, -r * 0.32, r * 0.1, 0, 0, r);
  body.addColorStop(0, light);
  body.addColorStop(0.5, mid);
  body.addColorStop(1, dark);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  if (hasRing) {
    ctx.save();
    ctx.rotate(-0.26);
    ctx.strokeStyle = `${light}88`;
    ctx.lineWidth = Math.max(1.2, r * 0.04);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.75, r * 0.42, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();
  }

  ctx.restore();
}

export default function SpaceFlightCanvas({ flightRef }) {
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

    const tints = ['#ffffff', '#eaf2ff', '#d4e6ff', '#fff3d6', '#e6dcff', '#d2fff0'];

    // Real 3D star coordinates around the camera
    const makeStars = () => {
      const count = width < 768 ? 130 : 250;
      return Array.from({ length: count }, () => ({
        x: (Math.random() - 0.5) * 2.2,
        y: (Math.random() - 0.5) * 1.8,
        z: 0.08 + Math.random() * 1.92,
        size: 0.45 + Math.random() * 1.35,
        phase: Math.random() * Math.PI * 2,
        speed: 0.5 + Math.random() * 1.1,
        color: tints[Math.floor(Math.random() * tints.length)],
      }));
    };

    const galaxyPts = createSpiralGalaxyPoints();
    const asteroids = createAsteroids();
    const trail = []; // subtle natural ion contrail particles
    let stars = makeStars();
    let timer = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = makeStars();
    };
    resize();

    const onResize = () => {
      clearTimeout(timer);
      timer = window.setTimeout(resize, 160);
    };

    let lastNow = performance.now();

    const render = (now) => {
      const dt = Math.min(0.05, (now - lastNow) * 0.001);
      lastNow = now;
      const t = now * 0.001;

      const fs = flightRef?.current || {
        active: false,
        progress: 0,
        speed: 0.04,
        bank: 0,
        yaw: 0,
        pitch: 0,
        accent: '#e6be82',
        encounter: null,
        passPlanets: [],
        rocketX: 0.5,
        rocketY: 0.65,
      };

      const speed = prefersReduced ? 0.01 : fs.speed;
      const active = Boolean(fs.active);
      const vpX = width * (0.5 + (fs.yaw || 0) * 0.16);
      const vpY = height * (0.48 + (fs.pitch || 0) * 0.14);
      const focal = Math.min(width, height) * 0.72;

      ctx.clearRect(0, 0, width, height);

      // Subtle camera roll opposite the rocket's banking angle (true 3rd-person feel!)
      ctx.save();
      ctx.translate(vpX, vpY);
      ctx.rotate(-(fs.bank || 0) * 0.0085);

      // Soft volumetric ambient nebula dust floating subtly in deep space
      const nebDriftX = Math.sin(t * 0.08) * 30 - (fs.yaw || 0) * 90;
      const nebDriftY = Math.cos(t * 0.07) * 18 - (fs.pitch || 0) * 60;
      const neb = ctx.createRadialGradient(nebDriftX, nebDriftY, 20, nebDriftX, nebDriftY, Math.max(width, height) * 0.58);
      neb.addColorStop(0, `${fs.accent}1f`);
      neb.addColorStop(0.45, 'rgba(56, 48, 112, 0.08)');
      neb.addColorStop(1, 'transparent');
      ctx.fillStyle = neb;
      ctx.fillRect(-width, -height, width * 2, height * 2);

      // 3D Starfield rushing smoothly toward the camera
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const prevZ = s.z;
        s.z -= speed * dt * (active ? 1.85 : 0.07);
        s.x -= (fs.yaw || 0) * dt * 0.16;
        s.y -= (fs.pitch || 0) * dt * 0.12;

        if (s.z <= 0.06) {
          s.z = 1.9 + Math.random() * 0.25;
          s.x = (Math.random() - 0.5) * 2.2;
          s.y = (Math.random() - 0.5) * 1.8;
          continue;
        }

        const sx = (s.x / s.z) * focal;
        const sy = (s.y / s.z) * focal;
        const depthAlpha = Math.max(0.08, Math.min(1, (1.95 - s.z) / 1.45));
        const twinkle = active ? 1 : 0.72 + Math.sin(t * s.speed + s.phase) * 0.28;
        ctx.globalAlpha = depthAlpha * twinkle;

        if (active && speed > 0.28) {
          const px = (s.x / prevZ) * focal;
          const py = (s.y / prevZ) * focal;
          const stretch = Math.min(4.8, 1 + speed * 2.2);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = Math.max(0.7, (1.85 - s.z) * 0.9);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx + (sx - px) * stretch, sy + (sy - py) * stretch);
          ctx.stroke();
        } else {
          ctx.fillStyle = s.color;
          const radius = Math.max(0.45, (1.9 - s.z) * s.size * 0.78);
          ctx.beginPath();
          ctx.arc(sx, sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      // Natural deep-space encounters rendered organically INSIDE the 3D starfield (NO stickers, NO badges!)
      if (active) {
        const p = fs.progress || 0;
        const envAlpha = Math.sin(Math.min(1, Math.max(0, (p - 0.08) / 0.84)) * Math.PI);

        // 1. Natural particle Spiral Galaxy drifting far off to the side
        if (fs.encounter === 'galaxy' && envAlpha > 0.02) {
          const gx = (-0.52 + p * 0.14) * width;
          const gy = (-0.2 + p * 0.06) * height;
          const gScale = 85 + p * 170;
          ctx.save();
          ctx.translate(gx, gy);
          ctx.rotate(-0.34 + p * 0.14);
          const core = ctx.createRadialGradient(0, 0, 2, 0, 0, gScale * 0.55);
          core.addColorStop(0, `rgba(255, 248, 224, ${0.42 * envAlpha})`);
          core.addColorStop(0.45, `rgba(167, 139, 250, ${0.18 * envAlpha})`);
          core.addColorStop(1, 'transparent');
          ctx.fillStyle = core;
          ctx.beginPath();
          ctx.arc(0, 0, gScale * 0.55, 0, Math.PI * 2);
          ctx.fill();

          for (let i = 0; i < galaxyPts.length; i++) {
            const gp = galaxyPts[i];
            ctx.globalAlpha = gp.alpha * envAlpha * 0.85;
            ctx.fillStyle = gp.color;
            ctx.beginPath();
            ctx.arc(gp.x * gScale, gp.y * gScale, gp.r, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          ctx.globalAlpha = 1;
        }

        // 2. Subtle, eerie, believable distant Alien Craft silhouette drifting smoothly (no cheesy beam!)
        if (fs.encounter === 'alien' && envAlpha > 0.05) {
          const ux = (0.42 - p * 0.24) * width;
          const uy = (-0.18 + Math.sin(p * Math.PI * 2) * 0.05) * height;
          const uSize = 36 + Math.sin(p * Math.PI) * 58;
          ctx.save();
          ctx.translate(ux, uy);
          ctx.rotate(-0.12 + Math.sin(t * 1.4) * 0.04);
          ctx.globalAlpha = envAlpha * 0.88;

          // Faint ambient cyan glow underneath hull
          const uGlow = ctx.createRadialGradient(0, uSize * 0.08, 2, 0, uSize * 0.08, uSize * 1.45);
          uGlow.addColorStop(0, 'rgba(94, 234, 212, 0.28)');
          uGlow.addColorStop(1, 'transparent');
          ctx.fillStyle = uGlow;
          ctx.beginPath();
          ctx.arc(0, uSize * 0.08, uSize * 1.45, 0, Math.PI * 2);
          ctx.fill();

          // Translucent glass dome
          ctx.fillStyle = 'rgba(125, 211, 252, 0.35)';
          ctx.beginPath();
          ctx.arc(0, -uSize * 0.04, uSize * 0.36, Math.PI, Math.PI * 2);
          ctx.fill();

          // Dark metallic saucer silhouette
          const uHull = ctx.createLinearGradient(-uSize, 0, uSize, 0);
          uHull.addColorStop(0, '#0f172a');
          uHull.addColorStop(0.46, '#475569');
          uHull.addColorStop(1, '#090d16');
          ctx.fillStyle = uHull;
          ctx.beginPath();
          ctx.ellipse(0, 0, uSize, uSize * 0.2, 0, 0, Math.PI * 2);
          ctx.fill();

          // Soft pulsing rim beacons
          for (let l = -2; l <= 2; l++) {
            const pulse = 0.35 + 0.65 * Math.abs(Math.sin(t * 4 + l * 0.9));
            ctx.globalAlpha = envAlpha * pulse;
            ctx.fillStyle = l === 0 ? '#fef08a' : '#5eead4';
            ctx.beginPath();
            ctx.arc(l * uSize * 0.34, uSize * 0.05, Math.max(1.5, uSize * 0.04), 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
          ctx.globalAlpha = 1;
        }

        // 3. Soft tumbling distant asteroids drifting out past the viewport edges
        if (fs.encounter === 'asteroids' && envAlpha > 0.04) {
          for (let i = 0; i < asteroids.length; i++) {
            const a = asteroids[i];
            const az = Math.max(0.18, a.z - p * 0.85);
            const ax = (a.x / az) * focal * 0.62;
            const ay = (a.y / az) * focal * 0.56;
            const ar = a.size / az;
            ctx.save();
            ctx.translate(ax, ay);
            ctx.rotate(a.rot + t * 0.45 * (i % 2 === 0 ? 1 : -1));
            ctx.globalAlpha = envAlpha * Math.min(0.85, 0.42 / az);
            ctx.fillStyle = i % 2 === 0 ? '#1e2430' : '#2c2f3b';
            ctx.beginPath();
            a.shape.forEach((pt, vi) => {
              if (vi === 0) ctx.moveTo(pt.x * ar, pt.y * ar);
              else ctx.lineTo(pt.x * ar, pt.y * ar);
            });
            ctx.closePath();
            ctx.fill();
            ctx.strokeStyle = 'rgba(203, 213, 225, 0.16)';
            ctx.lineWidth = 1;
            ctx.stroke();
            ctx.restore();
          }
          ctx.globalAlpha = 1;
        }

        // 4. Natural soft comet dust arc sweeping far ahead
        if (fs.encounter === 'comet' && envAlpha > 0.04) {
          const cx = (-0.36 + p * 0.72) * width;
          const cy = (-0.28 + p * 0.2) * height;
          const tail = ctx.createLinearGradient(cx, cy, cx - 260, cy - 110);
          tail.addColorStop(0, `rgba(224, 242, 254, ${0.72 * envAlpha})`);
          tail.addColorStop(0.35, `rgba(94, 234, 212, ${0.28 * envAlpha})`);
          tail.addColorStop(1, 'transparent');
          ctx.strokeStyle = tail;
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx - 260, cy - 110);
          ctx.stroke();

          ctx.globalAlpha = envAlpha * 0.9;
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        // 5. Distant binary star system glowing organically off-center
        if (fs.encounter === 'binary' && envAlpha > 0.04) {
          const bx = (0.28 - p * 0.12) * width;
          const by = (-0.18 + p * 0.05) * height;
          const orbit = 38 + p * 22;
          const ang = t * 0.9;
          const drawStar = (ox, oy, rad, inner, outer) => {
            const g = ctx.createRadialGradient(ox, oy, 1, ox, oy, rad * 4.5);
            g.addColorStop(0, inner);
            g.addColorStop(0.28, outer);
            g.addColorStop(1, 'transparent');
            ctx.globalAlpha = envAlpha * 0.92;
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(ox, oy, rad * 4.5, 0, Math.PI * 2);
            ctx.fill();
          };
          drawStar(bx + Math.cos(ang) * orbit, by + Math.sin(ang) * orbit * 0.45, 16, '#fff', 'rgba(125,211,252,0.48)');
          drawStar(bx - Math.cos(ang) * orbit, by - Math.sin(ang) * orbit * 0.45, 19, '#fff', 'rgba(253,186,116,0.5)');
          ctx.globalAlpha = 1;
        }

        // Distant intermediate planets silently gliding past on multi-planet trips (e.g. Contact -> About Me)
        const pp = fs.passPlanets || [];
        for (let i = 0; i < pp.length; i++) {
          const slot = (i + 1) / (pp.length + 1);
          const local = (p - slot + 0.24) / 0.48;
          if (local <= 0 || local >= 1) continue;
          const side = i % 2 === 0 ? -1 : 1;
          const px = side * (0.14 + local * 0.62) * width;
          const py = (-0.16 + local * 0.22) * height;
          const pr = 10 + Math.pow(local, 1.45) * 140;
          ctx.globalAlpha = Math.sin(local * Math.PI) * 0.92;
          drawDistantPlanet(ctx, px, py, pr, pp[i].planet.lightColor, pp[i].planet.midColor, pp[i].planet.darkColor, true);
          ctx.globalAlpha = 1;
        }
      }

      ctx.restore();

      // Subtle glowing ion contrail flowing behind the 3rd-person rocket during active flight
      if (active && fs.speed > 0.12) {
        const rx = width * (fs.rocketX ?? 0.5);
        const ry = height * (fs.rocketY ?? 0.65);
        trail.push({ x: rx, y: ry + 26, life: 1, r: 4 + Math.random() * 4, c: fs.accent });
        if (trail.length > 28) trail.shift();
      }
      for (let i = trail.length - 1; i >= 0; i--) {
        const tr = trail[i];
        tr.life -= dt * 2.4;
        tr.y += dt * (active ? 190 : 40);
        if (tr.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = tr.life * 0.42;
        ctx.fillStyle = i % 3 === 0 ? '#fef9c3' : tr.c;
        ctx.beginPath();
        ctx.arc(tr.x, tr.y, tr.r * tr.life, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      animId = window.requestAnimationFrame(render);
    };

    window.addEventListener('resize', onResize, { passive: true });
    animId = window.requestAnimationFrame(render);

    return () => {
      clearTimeout(timer);
      window.cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, [flightRef]);

  return <canvas ref={canvasRef} className="sf-canvas" aria-hidden="true" />;
}
