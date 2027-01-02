import { useEffect, useRef } from 'react';

function createSpiralGalaxyPoints() {
  const pts = [];
  const arms = 2;
  for (let i = 0; i < 280; i++) {
    const arm = i % arms;
    const t = Math.pow(Math.random(), 0.72);
    const radius = t;
    const spin = t * 4.4 + arm * Math.PI;
    const spread = (Math.random() - 0.5) * (0.28 + t * 0.52);
    const angle = spin + spread;
    pts.push({
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius * 0.42,
      r: (1 - t * 0.6) * (0.55 + Math.random() * 1.45),
      alpha: (1 - t * 0.72) * (0.28 + Math.random() * 0.62),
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

function createAsteroids() {
  return Array.from({ length: 12 }, (_, i) => {
    const side = i % 2 === 0 ? -1 : 1;
    const verts = 7 + (i % 3);
    const shape = Array.from({ length: verts }, (_, v) => {
      const a = (v / verts) * Math.PI * 2;
      const rad = 0.66 + ((Math.sin(i * 17.3 + v * 5.9) + 1) * 0.5) * 0.44;
      return { x: Math.cos(a) * rad, y: Math.sin(a) * rad };
    });
    return {
      x: side * (0.24 + Math.random() * 0.96),
      y: (Math.random() - 0.5) * 1.15,
      z: 0.25 + (i / 12) * 1.4,
      size: 9 + Math.random() * 24,
      rot: Math.random() * Math.PI * 2,
      shape,
    };
  });
}

function drawRoundedRect(ctx, x, y, w, h, rad) {
  const r = Math.min(rad, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawPlanetSphere(ctx, x, y, r, cfg, label = null, labelAlpha = 0, labelClamp = null, labelCounterRot = 0) {
  ctx.save();
  ctx.translate(x, y);

  // Soft atmospheric halo
  const halo = ctx.createRadialGradient(0, 0, r * 0.68, 0, 0, r * 1.72);
  halo.addColorStop(0, `${cfg.light}38`);
  halo.addColorStop(1, 'transparent');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(0, 0, r * 1.72, 0, Math.PI * 2);
  ctx.fill();

  const tilt = cfg.ringTilt ?? -0.26;
  if (cfg.hasRing) {
    ctx.save();
    ctx.rotate(tilt);
    ctx.strokeStyle = `${cfg.ring || cfg.light}5c`;
    ctx.lineWidth = Math.max(1, r * 0.036);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.78, r * 0.4, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Spherical shaded body
  const body = ctx.createRadialGradient(-r * 0.34, -r * 0.32, r * 0.1, 0, 0, r);
  body.addColorStop(0, cfg.light);
  body.addColorStop(0.5, cfg.mid);
  body.addColorStop(1, cfg.dark);
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();

  // Subtle organic cloud band across the middle
  ctx.save();
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = `${cfg.dark}44`;
  ctx.beginPath();
  ctx.ellipse(0, r * 0.18, r * 1.15, r * 0.18, -0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = `${cfg.light}1c`;
  ctx.beginPath();
  ctx.ellipse(-r * 0.1, -r * 0.24, r * 1.1, r * 0.14, -0.14, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  if (cfg.hasRing) {
    ctx.save();
    ctx.rotate(tilt);
    ctx.strokeStyle = `${cfg.ring || cfg.light}94`;
    ctx.lineWidth = Math.max(1.2, r * 0.042);
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 1.78, r * 0.4, 0, 0, Math.PI);
    ctx.stroke();
    ctx.restore();
  }

  // Crisp telemetry badge for crossed portfolio planets (forward, return & both sides!)
  if (label && labelAlpha > 0.08 && r > 16) {
    const fontSize = Math.round(Math.max(10.5, Math.min(13.5, 9.8 + r * 0.04)));
    ctx.font = `600 ${fontSize}px "Space Grotesk", Inter, sans-serif`;
    const textW = ctx.measureText(label).width;
    const padX = 11;
    const dotSpace = 12;
    const pillW = textW + padX * 2 + dotSpace;
    const pillH = Math.round(fontSize + 12);
    let badgeCenterX = 0;
    if (labelClamp) {
      const minX = labelClamp.min - x + pillW * 0.5;
      const maxX = labelClamp.max - x - pillW * 0.5;
      if (minX <= maxX) {
        badgeCenterX = Math.max(minX, Math.min(maxX, 0));
      }
    }
    ctx.save();
    ctx.translate(0, r + Math.max(14, r * 0.18));
    if (labelCounterRot) ctx.rotate(labelCounterRot);
    const pillX = badgeCenterX - pillW * 0.5;
    const pillY = 0;

    ctx.globalAlpha = Math.min(1, labelAlpha * 1.18);
    drawRoundedRect(ctx, pillX, pillY, pillW, pillH, pillH * 0.5);
    ctx.fillStyle = 'rgba(4, 10, 22, 0.9)';
    ctx.fill();
    ctx.strokeStyle = `${cfg.ring || cfg.light}c2`;
    ctx.lineWidth = 1.25;
    ctx.stroke();

    // Glowing planet indicator dot inside pill
    const dotX = pillX + padX + 3.5;
    const dotY = pillY + pillH * 0.5;
    ctx.fillStyle = cfg.light;
    ctx.beginPath();
    ctx.arc(dotX, dotY, 3.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f8fafc';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, dotX + 9, dotY + 0.5);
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

    const makeStars = () => {
      const count = width < 768 ? 130 : 260;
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
    const trail = [];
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
        direction: 1,
        speed: 0.04,
        bank: 0,
        yaw: 0,
        pitch: 0,
        accent: '#e6be82',
        encounter: null,
        extraWorlds: [],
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

      ctx.save();
      ctx.translate(vpX, vpY);
      ctx.rotate(-(fs.bank || 0) * 0.009);

      // Soft volumetric ambient nebula mist
      const nebX = Math.sin(t * 0.08) * 28 - (fs.yaw || 0) * 96;
      const nebY = Math.cos(t * 0.07) * 16 - (fs.pitch || 0) * 64;
      const neb = ctx.createRadialGradient(nebX, nebY, 20, nebX, nebY, Math.max(width, height) * 0.6);
      neb.addColorStop(0, `${fs.accent}1f`);
      neb.addColorStop(0.45, 'rgba(56, 48, 112, 0.08)');
      neb.addColorStop(1, 'transparent');
      ctx.fillStyle = neb;
      ctx.fillRect(-width, -height, width * 2, height * 2);

      // 3D Starfield
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const prevZ = s.z;
        s.z -= speed * dt * (active ? 1.55 : 0.06);
        s.x -= (fs.yaw || 0) * dt * 0.18;
        s.y -= (fs.pitch || 0) * dt * 0.14;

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

        if (active && speed > 0.22) {
          const px = (s.x / prevZ) * focal;
          const py = (s.y / prevZ) * focal;
          const stretch = Math.min(4.2, 1 + speed * 1.9);
          ctx.strokeStyle = s.color;
          ctx.lineWidth = Math.max(0.7, (1.85 - s.z) * 0.88);
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(sx + (sx - px) * stretch, sy + (sy - py) * stretch);
          ctx.stroke();
        } else {
          ctx.fillStyle = s.color;
          ctx.beginPath();
          ctx.arc(sx, sy, Math.max(0.45, (1.9 - s.z) * s.size * 0.78), 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;

      if (active) {
        const p = fs.progress || 0;
        const envAlpha = Math.sin(Math.min(1, Math.max(0, (p - 0.06) / 0.88)) * Math.PI);

        // Unique unvisited distant background worlds unique to THIS specific hop!
        const extras = fs.extraWorlds || [];
        for (let i = 0; i < extras.length; i++) {
          const ew = extras[i];
          const local = (p - ew.start) / (ew.end - ew.start);
          if (local <= 0 || local >= 1) continue;
          const alpha = Math.sin(local * Math.PI) * 0.9;
          const ex = (ew.x0 + (ew.x1 - ew.x0) * local) * width;
          const ey = (ew.y0 + (ew.y1 - ew.y0) * local) * height;
          const er = ew.r0 + Math.pow(local, 1.45) * (ew.r1 - ew.r0);
          ctx.globalAlpha = alpha;
          drawPlanetSphere(ctx, ex, ey, er, ew);
          ctx.globalAlpha = 1;
        }

        // Natural deep-space encounter for single hops
        if (fs.encounter === 'galaxy' && envAlpha > 0.02) {
          const gx = (-0.54 + p * 0.16) * width;
          const gy = (-0.22 + p * 0.08) * height;
          const gScale = 95 + p * 185;
          ctx.save();
          ctx.translate(gx, gy);
          ctx.rotate(-0.34 + p * 0.16);
          const core = ctx.createRadialGradient(0, 0, 2, 0, 0, gScale * 0.56);
          core.addColorStop(0, `rgba(255, 248, 224, ${0.42 * envAlpha})`);
          core.addColorStop(0.45, `rgba(167, 139, 250, ${0.18 * envAlpha})`);
          core.addColorStop(1, 'transparent');
          ctx.fillStyle = core;
          ctx.beginPath();
          ctx.arc(0, 0, gScale * 0.56, 0, Math.PI * 2);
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

        if (fs.encounter === 'alien' && envAlpha > 0.05) {
          const ux = (0.44 - p * 0.28) * width;
          const uy = (-0.16 + Math.sin(p * Math.PI * 2.2) * 0.06) * height;
          const uSize = 34 + Math.sin(p * Math.PI) * 58;
          ctx.save();
          ctx.translate(ux, uy);
          ctx.rotate(-0.1 + Math.sin(t * 1.4) * 0.04);
          ctx.globalAlpha = envAlpha * 0.88;
          const uGlow = ctx.createRadialGradient(0, uSize * 0.08, 2, 0, uSize * 0.08, uSize * 1.45);
          uGlow.addColorStop(0, 'rgba(94, 234, 212, 0.26)');
          uGlow.addColorStop(1, 'transparent');
          ctx.fillStyle = uGlow;
          ctx.beginPath();
          ctx.arc(0, uSize * 0.08, uSize * 1.45, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = 'rgba(125, 211, 252, 0.34)';
          ctx.beginPath();
          ctx.arc(0, -uSize * 0.04, uSize * 0.36, Math.PI, Math.PI * 2);
          ctx.fill();
          const uHull = ctx.createLinearGradient(-uSize, 0, uSize, 0);
          uHull.addColorStop(0, '#0f172a');
          uHull.addColorStop(0.46, '#475569');
          uHull.addColorStop(1, '#090d16');
          ctx.fillStyle = uHull;
          ctx.beginPath();
          ctx.ellipse(0, 0, uSize, uSize * 0.2, 0, 0, Math.PI * 2);
          ctx.fill();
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

        if (fs.encounter === 'asteroids' && envAlpha > 0.04) {
          for (let i = 0; i < asteroids.length; i++) {
            const a = asteroids[i];
            const az = Math.max(0.18, a.z - p * 0.9);
            const ax = (a.x / az) * focal * 0.62;
            const ay = (a.y / az) * focal * 0.56;
            const ar = a.size / az;
            ctx.save();
            ctx.translate(ax, ay);
            ctx.rotate(a.rot + t * 0.42 * (i % 2 === 0 ? 1 : -1));
            ctx.globalAlpha = envAlpha * Math.min(0.85, 0.44 / az);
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

        if (fs.encounter === 'comet' && envAlpha > 0.04) {
          const cx = (-0.42 + p * 0.84) * width;
          const cy = (-0.3 + p * 0.24) * height;
          const tail = ctx.createLinearGradient(cx, cy, cx - 280, cy - 115);
          tail.addColorStop(0, `rgba(224, 242, 254, ${0.76 * envAlpha})`);
          tail.addColorStop(0.35, `rgba(94, 234, 212, ${0.28 * envAlpha})`);
          tail.addColorStop(1, 'transparent');
          ctx.strokeStyle = tail;
          ctx.lineWidth = 5;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx - 280, cy - 115);
          ctx.stroke();
          ctx.globalAlpha = envAlpha * 0.92;
          ctx.fillStyle = '#f8fafc';
          ctx.beginPath();
          ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }

        if (fs.encounter === 'binary' && envAlpha > 0.04) {
          const bx = (0.28 - p * 0.14) * width;
          const by = (-0.18 + p * 0.06) * height;
          const orbit = 40 + p * 26;
          const ang = t * 0.85;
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
          drawStar(bx - Math.cos(ang) * orbit, by - Math.sin(ang) * orbit * 0.45, 20, '#fff', 'rgba(253,186,116,0.5)');
          ctx.globalAlpha = 1;
        }

        // Passing intermediate portfolio planets with crisp badges on BOTH sides (forward & return!)
        const pp = fs.passPlanets || [];
        const nPass = pp.length;
        const direction = fs.direction ?? 1;
        const cruiseStart = 0.08;
        const cruiseEnd = 0.74;
        const cruiseWindow = cruiseEnd - cruiseStart;
        const xSpread = width < 640 ? 0.28 : 0.39;
        const maxR = Math.min(116, Math.max(52, width * 0.14));
        const labelClamp = {
          min: -vpX + 12,
          max: width - vpX - 12,
        };

        for (let i = 0; i < nPass; i++) {
          const slot = nPass === 1 ? 0.41 : cruiseStart + ((i + 0.5) / nPass) * cruiseWindow;
          const span = nPass === 1 ? 0.52 : Math.min(0.4, (cruiseWindow / nPass) * 1.38);
          const local = (p - (slot - span * 0.5)) / span;
          if (local <= 0 || local >= 1) continue;

          // Mirror start side on return so forward & return sweep both sides cleanly
          const side = direction >= 0 ? (i % 2 === 0 ? -1 : 1) : i % 2 === 0 ? 1 : -1;
          const px = side * (0.09 + Math.pow(local, 1.05) * xSpread) * width;
          const py = (-0.15 + local * 0.16) * height;
          const pr = 10 + Math.pow(local, 1.32) * maxR;
          const alpha = Math.sin(local * Math.PI);
          const badgeLabel =
            width < 640
              ? `P${pp[i].num ?? i + 1} · ${pp[i].short.toUpperCase()}`
              : `P${pp[i].num ?? i + 1} · ${pp[i].title}`;

          ctx.globalAlpha = Math.min(1, alpha * 1.05);
          drawPlanetSphere(
            ctx,
            px,
            py,
            pr,
            {
              light: pp[i].planet.lightColor,
              mid: pp[i].planet.midColor,
              dark: pp[i].planet.darkColor,
              ring: pp[i].planet.ringColor,
              hasRing: true,
              ringTilt: side < 0 ? -0.24 : 0.22,
            },
            badgeLabel,
            alpha,
            labelClamp,
            (fs.bank || 0) * 0.009
          );
          ctx.globalAlpha = 1;
        }
      }

      ctx.restore();

      // Subtle engine ion contrail streaming behind the rocket
      if (active && fs.speed > 0.12) {
        const rx = width * (fs.rocketX ?? 0.5);
        const ry = height * (fs.rocketY ?? 0.65);
        trail.push({ x: rx, y: ry + 26, life: 1, r: 4 + Math.random() * 4, c: fs.accent });
        if (trail.length > 32) trail.shift();
      }
      for (let i = trail.length - 1; i >= 0; i--) {
        const tr = trail[i];
        tr.life -= dt * 2.1;
        tr.y += dt * (active ? 165 : 40);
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
