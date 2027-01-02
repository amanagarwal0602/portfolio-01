import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Award,
  Check,
  Copy,
  ExternalLink,
  FileText,
  Mail,
  MapPin,
  Phone,
  Volume2,
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './BrandIcons';
import { CraterMoon, GiantPlanet } from './PlanetArt';
import SpaceFlightCanvas from './SpaceFlightCanvas';
import SpaceshipController from './SpaceshipController';
import ThirdPersonRocket from './ThirdPersonRocket';
import starPortrait from '../assets/amit-star-portrait.jpg';
import {
  certificates,
  certificatesRepoUrl,
  competitiveStats,
  heroStats,
  impactMetrics,
  orbitalMilestones,
  profile,
  projects,
  skillConstellations,
  softSkills,
  spokenLanguages,
} from '../data/portfolioData';

const WORLDS = [
  {
    id: 'planet-about',
    num: 1,
    short: 'About',
    title: 'PLANET ABOUT ME',
    announcement: 'WELCOME TO PLANET ABOUT ME',
    invite: "Here you'll meet Amit Agarwal, his background in QA & AI data, and core highlights.",
    moonLabel: 'MOON OF ABOUT ME',
    moonTitle: 'QA · AI · DSA',
    side: 'left',
    accent: '#e6be82',
    bg: 'radial-gradient(circle at 22% 45%, #2a1c0a 0%, #0d0904 52%, #050402 100%)',
    planet: {
      lightColor: '#f3d08a',
      midColor: '#b57b32',
      darkColor: '#3a2209',
      bandColor: '#8d581d',
      ringColor: '#d9b574',
    },
    moon: { tint: '#f0e2c0', shade: '#6f5c3a' },
  },
  {
    id: 'planet-skills',
    num: 2,
    short: 'Skills',
    title: 'PLANET SKILLS',
    announcement: 'WELCOME TO PLANET SKILLS',
    invite: "Here you'll explore my programming languages, core CS foundations, tools, and AI quality skills.",
    moonLabel: 'MOON OF PLANET SKILLS',
    moonTitle: 'AI & QUALITY',
    side: 'right',
    accent: '#5eead4',
    bg: 'radial-gradient(circle at 78% 45%, #082c3d 0%, #03111c 54%, #02080e 100%)',
    planet: {
      lightColor: '#67e8f9',
      midColor: '#0e7490',
      darkColor: '#062c3d',
      bandColor: '#155e75',
      ringColor: '#7dd3fc',
    },
    moon: { tint: '#cdeef2', shade: '#3c6268' },
  },
  {
    id: 'planet-projects',
    num: 3,
    short: 'Projects',
    title: 'PLANET PROJECTS',
    announcement: 'WELCOME TO PLANET PROJECTS',
    invite: "Here you'll explore all 11 builds — status badges, live demos, and clickable GitHub code links.",
    moonLabel: 'MOON OF PLANET PROJECTS',
    moonTitle: '11 BUILDS & CODE',
    side: 'left',
    accent: '#4ade80',
    bg: 'radial-gradient(circle at 22% 45%, #0a3520 0%, #03140b 52%, #020a05 100%)',
    planet: {
      lightColor: '#4ade80',
      midColor: '#15803d',
      darkColor: '#052e16',
      bandColor: '#0f5132',
      ringColor: '#6ee7b7',
    },
    moon: { tint: '#dfe3bc', shade: '#5e6243' },
  },
  {
    id: 'planet-experience',
    num: 4,
    short: 'Experience',
    title: 'PLANET EXPERIENCE',
    announcement: 'WELCOME TO PLANET EXPERIENCE',
    invite: "Here you'll trace my internship at MidCentury Labs, AI voice data work, SIH 2025, and studies.",
    moonLabel: 'MOON OF EXPERIENCE',
    moonTitle: 'MIDCENTURY LABS',
    side: 'right',
    accent: '#c4b5fd',
    bg: 'radial-gradient(circle at 78% 45%, #23144a 0%, #0c061d 54%, #06030f 100%)',
    planet: {
      lightColor: '#c4b5fd',
      midColor: '#6d28d9',
      darkColor: '#250e4f',
      bandColor: '#4c1d95',
      ringColor: '#a78bfa',
    },
    moon: { tint: '#e4dcf8', shade: '#5e4f82' },
  },
  {
    id: 'planet-achievements',
    num: 5,
    short: 'Achievements',
    title: 'PLANET ACHIEVEMENTS',
    announcement: 'WELCOME TO PLANET ACHIEVEMENTS',
    invite: "Here you'll see my CodeChef 3-Star rating, 115+ LeetCode problems, impact, and certificates.",
    moonLabel: 'MOON OF ACHIEVEMENTS',
    moonTitle: '3★ CODECHEF',
    side: 'left',
    accent: '#fdba74',
    bg: 'radial-gradient(circle at 22% 45%, #3a170c 0%, #160704 54%, #0b0302 100%)',
    planet: {
      lightColor: '#fdba74',
      midColor: '#c2410c',
      darkColor: '#431407',
      bandColor: '#7c2d12',
      ringColor: '#fb923c',
    },
    moon: { tint: '#f6dcc0', shade: '#785035' },
  },
  {
    id: 'planet-contact',
    num: 6,
    short: 'Contact',
    title: 'PLANET CONTACT',
    announcement: 'FINAL STOP · PLANET CONTACT',
    invite: 'Open to software QA, testing, AI data quality, and engineering roles. Send a signal anytime.',
    moonLabel: 'MOON OF CONTACT',
    moonTitle: 'OPEN TO ROLES',
    side: 'right',
    accent: '#f9a8d4',
    bg: 'radial-gradient(circle at 78% 45%, #331026 0%, #12050d 54%, #080206 100%)',
    planet: {
      lightColor: '#f9a8d4',
      midColor: '#be185d',
      darkColor: '#450a25',
      bandColor: '#831843',
      ringColor: '#f472b6',
    },
    moon: { tint: '#f4d9e8', shade: '#73455f' },
  },
];

// 6 COMPLETELY UNIQUE flight profiles (variable unhurried durations 4.6s–9.2s, distinct maneuvers, unique extra background worlds!)
const HOP_PROFILES = [
  // 0: About Me -> Skills (4.6s): calm wide sweep drifting gently LEFT with comet dust
  {
    duration: 4600,
    encounter: 'comet',
    extraWorlds: [],
    motion: (raw, s) => ({
      yaw: -Math.sin(raw * Math.PI) * 0.46 * s,
      pitch: -Math.sin(raw * Math.PI) * 0.14 * s,
      bank: -Math.sin(raw * Math.PI) * 14 * s,
      rx: 0.5 - Math.sin(raw * Math.PI) * 0.11 * s,
      ry: 0.66 - Math.sin(raw * Math.PI) * 0.05,
    }),
  },
  // 1: Skills -> Projects (6.2s): slow diving curve RIGHT past Spiral Galaxy + unique Frosty Ice Exoplanet
  {
    duration: 6200,
    encounter: 'galaxy',
    extraWorlds: [
      {
        start: 0.14,
        end: 0.72,
        x0: 0.16,
        y0: -0.22,
        x1: 0.56,
        y1: 0.04,
        r0: 8,
        r1: 68,
        light: '#e0f2fe',
        mid: '#38bdf8',
        dark: '#0c4a6e',
        ring: '#bae6fd',
        hasRing: true,
        ringTilt: 0.34,
      },
    ],
    motion: (raw, s) => ({
      yaw: Math.pow(Math.sin(raw * Math.PI), 0.9) * 0.52 * s,
      pitch: Math.sin(raw * Math.PI * 1.2) * 0.18 * s,
      bank: Math.cos(raw * Math.PI * 0.9) * 17 * s,
      rx: 0.5 + Math.sin(raw * Math.PI) * 0.13 * s,
      ry: 0.68 + Math.sin(raw * Math.PI) * 0.04,
    }),
  },
  // 2: Projects -> Experience (7.4s): wide majestic slingshot left -> high center -> right past Alien Craft + 2 UNIQUE exoplanets
  {
    duration: 7400,
    encounter: 'alien',
    extraWorlds: [
      {
        start: 0.08,
        end: 0.56,
        x0: -0.14,
        y0: 0.12,
        x1: -0.58,
        y1: -0.12,
        r0: 10,
        r1: 82,
        light: '#fca5a5',
        mid: '#991b1b',
        dark: '#3b0a0a',
        hasRing: false,
      },
      {
        start: 0.42,
        end: 0.88,
        x0: 0.18,
        y0: -0.28,
        x1: 0.54,
        y1: -0.06,
        r0: 8,
        r1: 58,
        light: '#d9f99d',
        mid: '#4d7c0f',
        dark: '#1a2e05',
        ring: '#bef264',
        hasRing: true,
        ringTilt: -0.38,
      },
    ],
    motion: (raw, s) => ({
      yaw: Math.sin(raw * Math.PI * 2) * 0.48 * s,
      pitch: -Math.cos(raw * Math.PI * 2) * 0.16 * s,
      bank: Math.sin(raw * Math.PI * 2 + 0.6) * 18 * s,
      rx: 0.5 - Math.sin(raw * Math.PI * 2) * 0.12 * s,
      ry: 0.65 - Math.sin(raw * Math.PI) * 0.08,
    }),
  },
  // 3: Experience -> Achievements (5.4s): steady low-altitude weave threading asteroids + dark Volcanic ringed world
  {
    duration: 5400,
    encounter: 'asteroids',
    extraWorlds: [
      {
        start: 0.22,
        end: 0.82,
        x0: 0.26,
        y0: 0.18,
        x1: 0.62,
        y1: -0.04,
        r0: 9,
        r1: 72,
        light: '#fed7aa',
        mid: '#57534e',
        dark: '#1c1917',
        ring: '#fb923c',
        hasRing: true,
        ringTilt: 0.18,
      },
    ],
    motion: (raw, s) => ({
      yaw: Math.sin(raw * Math.PI * 3) * 0.26 * s,
      pitch: Math.sin(raw * Math.PI * 2) * 0.09 * s,
      bank: Math.cos(raw * Math.PI * 3) * 11 * s,
      rx: 0.5 + Math.sin(raw * Math.PI * 3) * 0.08 * s,
      ry: 0.7 + Math.cos(raw * Math.PI * 2) * 0.025,
    }),
  },
  // 4: Achievements -> Contact (6.6s): grand high-altitude arc over Binary Stars + Pearl-Lavender world
  {
    duration: 6600,
    encounter: 'binary',
    extraWorlds: [
      {
        start: 0.18,
        end: 0.76,
        x0: -0.22,
        y0: -0.24,
        x1: -0.58,
        y1: 0.06,
        r0: 8,
        r1: 64,
        light: '#f5d0fe',
        mid: '#7e22ce',
        dark: '#2e1065',
        ring: '#f0abfc',
        hasRing: true,
        ringTilt: -0.14,
      },
    ],
    motion: (raw, s) => ({
      yaw: Math.sin(raw * Math.PI * 1.4) * 0.38 * s,
      pitch: -Math.sin(raw * Math.PI) * 0.24 * s,
      bank: Math.sin(raw * Math.PI * 1.4) * -13 * s,
      rx: 0.5 - Math.sin(raw * Math.PI * 1.4) * 0.09 * s,
      ry: 0.62 - Math.sin(raw * Math.PI) * 0.09,
    }),
  },
];

// Serene unhurried grand-tour return & multi-planet path that gently banks past crossed planets on both sides
const GRAND_TOUR_MOTION = (raw, s, direction = 1, passCount = 1) => {
  const cruiseStart = 0.08;
  const cruiseEnd = 0.74;
  const cruiseWindow = cruiseEnd - cruiseStart;
  let dodge = 0;

  for (let i = 0; i < passCount; i++) {
    const slot = passCount === 1 ? 0.41 : cruiseStart + ((i + 0.5) / passCount) * cruiseWindow;
    const span = passCount === 1 ? 0.52 : Math.min(0.4, (cruiseWindow / passCount) * 1.38);
    const local = (raw - (slot - span * 0.5)) / span;
    if (local <= 0 || local >= 1) continue;
    const side = direction >= 0 ? (i % 2 === 0 ? -1 : 1) : i % 2 === 0 ? 1 : -1;
    // Gently lean opposite each passing planet so the ship weaves cleanly between both sides
    dodge += -side * Math.sin(local * Math.PI);
  }

  return {
    yaw: dodge * 0.24 * s + Math.sin(raw * Math.PI * 2) * 0.09 * s * direction,
    pitch: Math.sin(raw * Math.PI * 1.6) * 0.08 * s,
    bank: dodge * 12 * s + Math.cos(raw * Math.PI * 2) * 4 * s * direction,
    rx: 0.5 + dodge * 0.055 * s,
    ry: 0.69 + Math.sin(raw * Math.PI * 1.6) * 0.025,
  };
};

const STATUS_CLASS = {
  Completed: 'completed',
  'In Progress': 'in-progress',
  Prototype: 'prototype',
};

const PROJECT_FILTERS = ['All', 'Completed', 'In Progress', 'Prototype'];
const CURRENT_YEAR = new Date().getFullYear();

export default function GalaxyVoyage() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [flightMeta, setFlightMeta] = useState(null); // { toWorld, announcement } only during active flight
  const [projectFilter, setProjectFilter] = useState('All');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [copied, setCopied] = useState(false);

  const activeIdxRef = useRef(0);
  const flightActiveRef = useRef(false);
  const flightRafRef = useRef(0);
  const cooldownUntilRef = useRef(0);
  const edgeAccRef = useRef(0);
  const touchStartYRef = useRef(null);

  // Shared real-time 3D flight state read directly by SpaceFlightCanvas (0 React re-renders per frame!)
  const flightRef = useRef({
    active: false,
    progress: 0,
    direction: 1,
    speed: 0.04,
    bank: 0,
    yaw: 0,
    pitch: 0,
    accent: WORLDS[0].accent,
    encounter: null,
    extraWorlds: [],
    passPlanets: [],
    rocketX: 0.5,
    rocketY: 0.65,
  });

  // Direct DOM refs animated at locked 60fps during 3rd-person flight
  const worldWrapRef = useRef(null);
  const backdropPlanetRef = useRef(null);
  const moonRef = useRef(null);
  const rocketWrapRef = useRef(null);
  const destStarRef = useRef(null);
  const destPlanetRef = useRef(null);

  const activeWorld = WORLDS[activeIdx];
  const prevWorld = activeIdx > 0 ? WORLDS[activeIdx - 1] : null;
  const nextWorld = activeIdx < WORLDS.length - 1 ? WORLDS[activeIdx + 1] : null;

  const completeFlight = useCallback((targetIdx) => {
    if (flightRafRef.current) {
      window.cancelAnimationFrame(flightRafRef.current);
      flightRafRef.current = 0;
    }

    flightActiveRef.current = false;
    flightRef.current.active = false;
    flightRef.current.direction = 1;
    flightRef.current.speed = 0.04;
    flightRef.current.bank = 0;
    flightRef.current.yaw = 0;
    flightRef.current.pitch = 0;
    flightRef.current.accent = WORLDS[targetIdx].accent;
    flightRef.current.encounter = null;
    flightRef.current.extraWorlds = [];
    flightRef.current.passPlanets = [];

    document.body.style.overflow = '';
    setActiveIdx(targetIdx);
    activeIdxRef.current = targetIdx;
    setFlightMeta(null);
    edgeAccRef.current = 0;
    cooldownUntilRef.current = performance.now() + 900;
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (worldWrapRef.current) {
      worldWrapRef.current.style.opacity = '1';
      worldWrapRef.current.style.transform = 'translate3d(0, 0, 0) scale(1)';
    }
    if (rocketWrapRef.current) {
      rocketWrapRef.current.style.opacity = '0';
    }
    if (destStarRef.current) destStarRef.current.style.opacity = '0';
    if (destPlanetRef.current) destPlanetRef.current.style.opacity = '0';
  }, []);

  // Seamless 3.6s - 4.8s 3rd-person spacecraft flight (NO modal box, NO dotted line, WHOLE universe moves with the rocket!)
  const launchFlight = useCallback(
    (targetIdx) => {
      const fromIdx = activeIdxRef.current;
      if (targetIdx === fromIdx || flightActiveRef.current) return;

      const prefersReduced =
        window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        completeFlight(targetIdx);
        return;
      }

      const from = WORLDS[fromIdx];
      const to = WORLDS[targetIdx];
      const isReturnLoop = fromIdx === WORLDS.length - 1 && targetIdx === 0;
      const direction = targetIdx > fromIdx ? 1 : -1;

      // Intermediate worlds to glide past with crisp names on BOTH forward and return multi-planet trips
      const passPlanets = [];
      const passIndices = [];
      if (Math.abs(targetIdx - fromIdx) > 1) {
        for (let i = fromIdx + direction; i !== targetIdx; i += direction) {
          passPlanets.push(WORLDS[i]);
          passIndices.push(i);
        }
      }

      const hopIdx = Math.min(HOP_PROFILES.length - 1, Math.min(fromIdx, targetIdx));
      const profileCfg = HOP_PROFILES[hopIdx];
      const isMulti = passPlanets.length > 0;

      const encounter = isMulti ? null : profileCfg.encounter;
      const extraWorlds = isMulti ? [] : profileCfg.extraWorlds;
      const duration = isReturnLoop
        ? 9200
        : isMulti
          ? Math.max(5800, passPlanets.length === 4 ? 9200 : passPlanets.length * 2250 + 1800)
          : profileCfg.duration;
      const motionFn = isMulti ? GRAND_TOUR_MOTION : profileCfg.motion;

      flightActiveRef.current = true;
      edgeAccRef.current = 0;
      document.body.style.overflow = 'hidden';

      flightRef.current.active = true;
      flightRef.current.progress = 0;
      flightRef.current.direction = direction;
      flightRef.current.accent = to.accent;
      flightRef.current.encounter = encounter;
      flightRef.current.extraWorlds = extraWorlds;
      flightRef.current.passPlanets = passPlanets;

      setFlightMeta({
        fromIdx,
        toIdx: targetIdx,
        direction,
        isMulti,
        passIndices,
        passingIdx: null,
        crossedIndices: [],
        toWorld: to,
        fromWorld: from,
        announcement: isReturnLoop
          ? 'RETURNING TO PLANET ABOUT ME'
          : direction < 0
            ? `RETURNING TO ${to.title}`
            : `FLYING TO ${to.title}`,
      });

      const startTime = performance.now();
      let swapped = false;
      let arrivedAnnounced = false;
      let lastPassIdx = -1;
      const cruiseStart = 0.08;
      const cruiseEnd = 0.74;
      const cruiseWindow = cruiseEnd - cruiseStart;

      const tick = (now) => {
        const raw = Math.min(1, (now - startTime) / duration);
        flightRef.current.progress = raw;

        // Calm, unhurried acceleration -> serene cruise -> gentle deceleration
        const speedCurve = Math.sin(raw * Math.PI);
        flightRef.current.speed = 0.08 + Math.pow(speedCurve, 0.85) * (isMulti ? 1.18 : 1.32);

        // Unique maneuver profile per hop (mirrored smoothly when returning!)
        const m = isMulti
          ? motionFn(raw, speedCurve, direction, passPlanets.length)
          : motionFn(raw, speedCurve);
        const yaw = isMulti ? m.yaw : m.yaw * direction;
        const pitch = m.pitch;
        const bank = isMulti ? m.bank : m.bank * direction;
        const rxPct = isMulti ? m.rx : 0.5 + (m.rx - 0.5) * direction;
        const ry = m.ry;

        flightRef.current.yaw = yaw;
        flightRef.current.pitch = pitch;
        flightRef.current.bank = bank;

        const ryPct =
          raw < 0.14
            ? 0.88 - (raw / 0.14) * (0.88 - ry)
            : raw > 0.82
              ? ry - ((raw - 0.82) / 0.18) * 0.16
              : ry;
        flightRef.current.rocketX = rxPct;
        flightRef.current.rocketY = ryPct;

        // Live passing planet announcement & controller telemetry synced with canvas pass window!
        if (isMulti && raw >= cruiseStart && raw < cruiseEnd) {
          const pIdx = Math.min(
            passPlanets.length - 1,
            Math.floor(((raw - cruiseStart) / cruiseWindow) * passPlanets.length)
          );
          if (pIdx !== lastPassIdx) {
            lastPassIdx = pIdx;
            const passedWorld = passPlanets[pIdx];
            setFlightMeta({
              fromIdx,
              toIdx: targetIdx,
              direction,
              isMulti,
              passIndices,
              passingIdx: passIndices[pIdx],
              crossedIndices: passIndices.slice(0, pIdx),
              toWorld: to,
              fromWorld: from,
              announcement: `PASSING P${passedWorld.num} · ${passedWorld.title}`,
            });
          }
        }

        if (rocketWrapRef.current) {
          const rScale =
            raw < 0.2
              ? 1.0 + (raw / 0.2) * 0.16
              : raw > 0.72
                ? 1.16 * (1 - ((raw - 0.72) / 0.28) * 0.88)
                : 1.16;
          const rOp = raw < 0.08 ? raw / 0.08 : raw > 0.9 ? Math.max(0, 1 - (raw - 0.9) / 0.1) : 1;
          rocketWrapRef.current.style.opacity = rOp.toFixed(3);
          rocketWrapRef.current.style.left = `${(rxPct * 100).toFixed(2)}%`;
          rocketWrapRef.current.style.top = `${(ryPct * 100).toFixed(2)}%`;
          rocketWrapRef.current.style.transform = `translate3d(-50%, -50%, 0) rotate(${bank.toFixed(1)}deg) scale(${rScale.toFixed(3)})`;
        }

        // Phase A: Departing planet smoothly recedes & hits exact 0 opacity with zero lingering ghost frame
        const exitEnd = isMulti ? 0.16 : 0.24;
        if (worldWrapRef.current) {
          if (raw < exitEnd) {
            const d = raw / exitEnd;
            const ease = d * d;
            worldWrapRef.current.style.opacity = (1 - ease).toFixed(3);
            worldWrapRef.current.style.transform = `translate3d(${(-yaw * 80).toFixed(1)}px, ${(-ease * 95).toFixed(1)}px, 0) scale(${(1 - ease * 0.14).toFixed(3)})`;
          } else if (raw < 0.78) {
            worldWrapRef.current.style.opacity = '0';
          }
        }

        // Swap hidden DOM content cleanly mid-flight while camera is in open deep space
        if (raw >= 0.42 && !swapped) {
          swapped = true;
          setActiveIdx(targetIdx);
          activeIdxRef.current = targetIdx;
          window.scrollTo({ top: 0, behavior: 'auto' });
          if (worldWrapRef.current) {
            worldWrapRef.current.style.opacity = '0';
          }
        }

        // Tiny pinpoint star dead-ahead in deep space (lingers during multi-planet crossings!)
        if (destStarRef.current) {
          let starOp = 0;
          if (isMulti) {
            starOp =
              raw < 0.1
                ? 0
                : raw < 0.28
                  ? (raw - 0.1) / 0.18
                  : raw < 0.64
                    ? 0.92
                    : Math.max(0, 0.92 * (1 - (raw - 0.64) / 0.2));
          } else {
            starOp =
              raw < 0.16
                ? 0
                : raw < 0.4
                  ? (raw - 0.16) / 0.24
                  : Math.max(0, 1 - (raw - 0.4) / 0.3);
          }
          const starSc = 0.6 + raw * 2.1;
          destStarRef.current.style.opacity = starOp.toFixed(3);
          destStarRef.current.style.transform = `translate3d(${(-yaw * 140).toFixed(1)}px, ${(-pitch * 80).toFixed(1)}px, 0) scale(${starSc.toFixed(3)})`;
        }

        // ...continuously enlarges into the full giant ringed destination planet (after intermediate worlds clear on multi-planet hops!)
        if (destPlanetRef.current) {
          const destStart = isMulti ? 0.62 : 0.28;
          const destSpan = isMulti ? 0.32 : 0.62;
          const growRaw = Math.max(0, Math.min(1, (raw - destStart) / destSpan));
          const growEased = Math.pow(growRaw, 1.85);
          const pScale = 0.025 + growEased * 1.45;
          const fadeOutStart = isMulti ? 0.88 : 0.8;
          const fadeOutSpan = isMulti ? 0.12 : 0.18;
          const pOp =
            raw < destStart
              ? 0
              : raw < fadeOutStart
                ? Math.min(1, growRaw * 2.1)
                : Math.max(0, 1 - (raw - fadeOutStart) / fadeOutSpan);
          destPlanetRef.current.style.opacity = pOp.toFixed(3);
          destPlanetRef.current.style.transform = `translate3d(${(-yaw * 180).toFixed(1)}px, ${(-pitch * 90).toFixed(1)}px, 0) scale(${pScale.toFixed(3)})`;
        }

        // Update cabin announcement softly right before atmosphere arrival (all intermediate planets now marked crossed!)
        if (raw >= cruiseEnd && !arrivedAnnounced) {
          arrivedAnnounced = true;
          setFlightMeta({
            fromIdx,
            toIdx: targetIdx,
            direction,
            isMulti,
            passIndices,
            passingIdx: null,
            crossedIndices: passIndices.slice(),
            toWorld: to,
            fromWorld: from,
            announcement: `LANDING ON ${to.title}`,
          });
        }

        // Phase C (0.78 -> 1.0): New planet's cards smoothly expand & settle right in place!
        if (raw >= 0.78 && worldWrapRef.current) {
          const enter = (raw - 0.78) / 0.22;
          const eased = 1 - Math.pow(1 - enter, 3);
          worldWrapRef.current.style.opacity = eased.toFixed(3);
          worldWrapRef.current.style.transform = `translate3d(0, ${((1 - eased) * 28).toFixed(1)}px, 0) scale(${(0.94 + eased * 0.06).toFixed(3)})`;
        }

        if (raw < 1) {
          flightRafRef.current = window.requestAnimationFrame(tick);
        } else {
          completeFlight(targetIdx);
        }
      };

      flightRafRef.current = window.requestAnimationFrame(tick);
    },
    [completeFlight]
  );

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (flightRafRef.current) window.cancelAnimationFrame(flightRafRef.current);
      document.body.style.overflow = '';
    };
  }, []);

  // Space / Escape instantly finishes flight onto target planet
  useEffect(() => {
    const onKey = (e) => {
      if ((e.code === 'Space' || e.key === ' ' || e.key === 'Escape') && flightActiveRef.current) {
        e.preventDefault();
        const target = flightMeta?.toWorld
          ? WORLDS.findIndex((w) => w.id === flightMeta.toWorld.id)
          : activeIdxRef.current;
        completeFlight(target >= 0 ? target : activeIdxRef.current);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [flightMeta, completeFlight]);

  // Automatic scroll-boundary launch:
  // Scroll down past any planet -> automatically flies to next planet (and Contact -> loops home to About Me!)
  // Scroll up at top of any planet -> automatically flies back to previous planet!
  useEffect(() => {
    const canLaunch = () => !flightActiveRef.current && performance.now() >= cooldownUntilRef.current;

    const onWheel = (e) => {
      if (!canLaunch()) return;
      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);
      const atBottom = scrollY >= maxScroll - 8;
      const atTop = scrollY <= 4;

      if (e.deltaY > 10 && atBottom) {
        edgeAccRef.current += e.deltaY;
        if (edgeAccRef.current > 48) {
          const nextIdx = activeIdxRef.current < WORLDS.length - 1 ? activeIdxRef.current + 1 : 0;
          launchFlight(nextIdx);
        }
      } else if (e.deltaY < -10 && atTop && activeIdxRef.current > 0) {
        edgeAccRef.current += Math.abs(e.deltaY);
        if (edgeAccRef.current > 48) {
          launchFlight(activeIdxRef.current - 1);
        }
      } else {
        edgeAccRef.current = 0;
      }
    };

    const onTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (e) => {
      if (!canLaunch() || touchStartYRef.current === null) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const dy = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(dy) < 48) return;

      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - vh);

      if (dy > 0 && scrollY >= maxScroll - 14) {
        const nextIdx = activeIdxRef.current < WORLDS.length - 1 ? activeIdxRef.current + 1 : 0;
        launchFlight(nextIdx);
      } else if (dy < 0 && scrollY <= 8 && activeIdxRef.current > 0) {
        launchFlight(activeIdxRef.current - 1);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [launchFlight]);

  // Subtle parallax inside the landed planet when scrolling tall sections (Projects / Achievements)
  useEffect(() => {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let ticking = false;
    const update = () => {
      ticking = false;
      if (flightActiveRef.current) return;
      const vh = window.innerHeight || 800;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      const dir = activeWorld.side === 'left' ? 1 : -1;

      if (backdropPlanetRef.current) {
        const px = ratio * -85 * dir;
        const py = ratio * 32;
        backdropPlanetRef.current.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scale(${(1 + ratio * 0.06).toFixed(3)})`;
      }
      if (moonRef.current) {
        moonRef.current.style.transform = `translate3d(${(ratio * 34 * dir).toFixed(1)}px, ${(ratio * 14).toFixed(1)}px, 0)`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [activeIdx, activeWorld.side]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const filteredProjects =
    projectFilter === 'All'
      ? projects
      : projects.filter((p) => p.status === projectFilter);

  const visibleCertificates = showAllCerts
    ? certificates
    : certificates.filter((c) => c.featured);
  const hiddenCertCount = certificates.length - certificates.filter((c) => c.featured).length;

  const skyAccent = flightMeta ? flightMeta.toWorld.accent : activeWorld.accent;

  return (
    <div className="cw-shell" style={{ '--w-accent': skyAccent }}>
      {/* Seamless living deep-space atmosphere cross-fading smoothly across the 3.6-4.8s flight */}
      <div className="cw-sky" aria-hidden="true">
        {WORLDS.map((w) => {
          const isSkyActive = flightMeta ? w.id === flightMeta.toWorld.id : w.id === activeWorld.id;
          return (
            <div
              key={w.id}
              className={`cw-sky-layer ${isSkyActive ? 'active' : ''}`}
              style={{ background: w.bg }}
            />
          );
        })}
      </div>

      {/* True 3D perspective starfield + natural spiral galaxy / distant alien silhouette / asteroids / comets */}
      <SpaceFlightCanvas flightRef={flightRef} />

      {/* Approaching planet starting as a tiny pinpoint star dead-ahead in 3D space! */}
      <div
        ref={destStarRef}
        className="tp-dest-star"
        style={{ '--dest-c': skyAccent }}
        aria-hidden="true"
      />
      <div ref={destPlanetRef} className="tp-dest-planet" aria-hidden="true">
        {flightMeta && (
          <GiantPlanet
            id={`tp-dest-${flightMeta.toWorld.id}`}
            {...flightMeta.toWorld.planet}
            flip={flightMeta.toWorld.side === 'right'}
          />
        )}
      </div>

      {/* 3rd-Person Chase-Cam Rocket (only appears seamlessly during flight — never sitting on landed planet cards!) */}
      <div ref={rocketWrapRef} className="tp-rocket-wrap" aria-hidden="true">
        <ThirdPersonRocket accentColor={skyAccent} boosting={Boolean(flightMeta)} />
      </div>

      {/* Top HUD */}
      <header className="cw-hud">
        <button
          type="button"
          className="cw-brand cw-brand-btn"
          onClick={() => launchFlight(0)}
          title="Fly back to Planet About Me"
        >
          <span className="cw-brand-mark">{profile.monogram}</span>
          <span className="cw-brand-text">{profile.name}</span>
        </button>

        <div className="cw-announcement" role="status" aria-live="polite">
          <Volume2 size={14} className="cw-ann-icon" />
          <span className="cw-ann-text">
            {flightMeta ? flightMeta.announcement : activeWorld.announcement}
          </span>
        </div>

        <div className="cw-hud-right">
          <SpaceshipController
            worlds={WORLDS}
            activeIdx={activeIdx}
            flightMeta={flightMeta}
            flightRef={flightRef}
            onNavigate={launchFlight}
            onSkip={() => {
              const target =
                typeof flightMeta?.toIdx === 'number'
                  ? flightMeta.toIdx
                  : activeIdxRef.current;
              completeFlight(target);
            }}
          />
        </div>
      </header>

      {/* Subtle skip hint ONLY during active flight */}
      {flightMeta && (
        <button
          type="button"
          className="tp-skip-hint"
          onClick={() => {
            const idx = WORLDS.findIndex((w) => w.id === flightMeta.toWorld.id);
            completeFlight(idx >= 0 ? idx : activeIdx);
          }}
        >
          SPACE TO LAND NOW
        </button>
      )}

      {/* Active Planet Environment (moves & recedes smoothly with 3rd-person rocket camera!) */}
      <main className="cw-main" ref={worldWrapRef}>
        <section
          key={activeWorld.id}
          id={activeWorld.id}
          className={`cw-world ${activeWorld.side} ${activeIdx === 0 ? 'is-about' : ''}`}
          style={{ '--w-accent': activeWorld.accent }}
        >
          <div
            className={`cw-backdrop-planet ${activeWorld.side}`}
            ref={backdropPlanetRef}
            aria-hidden="true"
          >
            <GiantPlanet
              id={activeWorld.id}
              {...activeWorld.planet}
              flip={activeWorld.side === 'right'}
            />
          </div>

          <div className="cw-inner">
            {prevWorld && (
              <div className="cw-scroll-cue-line top" style={{ color: prevWorld.accent }}>
                <ArrowUp size={12} />
                <span>Scroll up to return to {prevWorld.title}</span>
              </div>
            )}

            <div
              className={`cw-world-hero-row ${activeWorld.side === 'right' ? 'reverse' : ''} ${
                activeIdx === 0 ? 'compact' : ''
              }`}
            >
              <div className="cw-world-head">
                <div className="cw-world-title">{activeWorld.title}</div>
                <p className="cw-world-invite">{activeWorld.invite}</p>
              </div>
              <div className="cw-orbit-moon" ref={moonRef}>
                <div className="cw-moon-kicker">{activeWorld.moonLabel}</div>
                <CraterMoon
                  id={activeWorld.id}
                  {...activeWorld.moon}
                  size={activeIdx === 0 ? 96 : 128}
                />
                <div className="cw-moon-title">{activeWorld.moonTitle}</div>
              </div>
            </div>

            {/* WORLD 01: ABOUT ME — integrated stardust portrait + clean editorial metrics fitting 100vh */}
            {activeWorld.id === 'planet-about' && (
              <div className="cw-about-card">
                <div className="cw-about-top">
                  <div className="cw-about-main">
                    <h1 className="cw-hero-name">{profile.name}</h1>
                    <p className="cw-hero-tag">{profile.tagline}</p>
                    <p className="cw-hero-bio">{profile.objective}</p>

                    <div className="cw-links-row">
                      <a href={profile.resumeUrl} target="_blank" rel="noreferrer" className="cw-pill-btn solid">
                        <FileText size={15} />
                        <span>Resume</span>
                      </a>
                      <a href={profile.github} target="_blank" rel="noreferrer" className="cw-pill-btn">
                        <GithubIcon size={15} />
                        <span>GitHub</span>
                      </a>
                      <a href={profile.linkedin} target="_blank" rel="noreferrer" className="cw-pill-btn">
                        <LinkedinIcon size={15} />
                        <span>LinkedIn</span>
                      </a>
                      <span className="cw-loc">
                        <MapPin size={13} />
                        {profile.location}
                      </span>
                    </div>
                  </div>

                  <div className="cw-portrait-frame">
                    <div className="cw-portrait-orbit" aria-hidden="true" />
                    <div className="cw-portrait-disk">
                      <img src={starPortrait} alt="Amit Agarwal" className="cw-portrait-photo" />
                    </div>
                  </div>
                </div>

                <div className="cw-metrics-strip">
                  {heroStats.map((s) => (
                    <div key={s.label} className="cw-metric-item">
                      <div className="cw-metric-val">{s.value}</div>
                      <div className="cw-metric-label">{s.label}</div>
                      <div className="cw-metric-sub">{s.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* WORLD 02: SKILLS */}
            {activeWorld.id === 'planet-skills' && (
              <div className="cw-skills-grid">
                {skillConstellations.map((group) => (
                  <div key={group.id} className="cw-surface">
                    <div className="cw-surface-head">
                      <h3>{group.title}</h3>
                      <span>{group.code}</span>
                    </div>
                    <div className="cw-chip-row">
                      {group.items.map((item) => (
                        <span key={item} className="cw-chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="cw-surface">
                  <div className="cw-surface-head">
                    <h3>Soft Skills</h3>
                    <span>05</span>
                  </div>
                  <div className="cw-chip-row">
                    {softSkills.map((s) => (
                      <span key={s} className="cw-chip subtle">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="cw-surface">
                  <div className="cw-surface-head">
                    <h3>Spoken Languages</h3>
                    <span>06</span>
                  </div>
                  <div className="cw-lang-grid">
                    {spokenLanguages.map((l) => (
                      <div key={l.name} className="cw-lang-item">
                        <strong>{l.name}</strong>
                        <span>{l.level}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* WORLD 03: PROJECTS */}
            {activeWorld.id === 'planet-projects' && (
              <>
                <div className="cw-filters">
                  {PROJECT_FILTERS.map((f) => {
                    const count =
                      f === 'All'
                        ? projects.length
                        : projects.filter((p) => p.status === f).length;
                    return (
                      <button
                        key={f}
                        type="button"
                        className={`cw-filter-btn ${projectFilter === f ? 'active' : ''}`}
                        onClick={() => setProjectFilter(f)}
                      >
                        {f} <span>{count}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="cw-projects-grid">
                  {filteredProjects.map((project) => (
                    <article
                      key={project.id}
                      className="cw-surface cw-project-card"
                      style={{ '--card-accent': project.theme.accent }}
                    >
                      <div className="cw-project-top">
                        <span className="cw-project-dot" style={{ background: project.theme.core }} />
                        <div className="cw-project-head">
                          <div className="cw-project-code-row">
                            <span className="cw-project-code">
                              #{project.code} · {project.year} · {project.category}
                            </span>
                            {project.status && (
                              <span className={`project-status-badge ${STATUS_CLASS[project.status] || ''}`}>
                                {project.status}
                              </span>
                            )}
                          </div>
                          <h3 className="cw-project-title">{project.title}</h3>
                          <div className="cw-project-ctx">{project.context}</div>
                        </div>
                      </div>

                      <div className="cw-tag-row">
                        {project.stack.map((tech) => (
                          <span key={tech} className="cw-tag">
                            {tech}
                          </span>
                        ))}
                      </div>

                      <ul className="cw-bullets">
                        {project.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>

                      {(project.githubUrl || project.liveUrl) && (
                        <div className="cw-card-actions">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="project-icon-link"
                              aria-label={`View ${project.title} source code on GitHub`}
                            >
                              <GithubIcon size={15} />
                              <span>Code</span>
                            </a>
                          )}
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="project-icon-link secondary"
                              aria-label={`Open ${project.title} live demo`}
                            >
                              <ExternalLink size={14} />
                              <span>Live</span>
                            </a>
                          )}
                        </div>
                      )}
                    </article>
                  ))}
                </div>
              </>
            )}

            {/* WORLD 04: EXPERIENCE */}
            {activeWorld.id === 'planet-experience' && (
              <div className="cw-timeline">
                {orbitalMilestones.map((m) => (
                  <article
                    key={m.id}
                    className="cw-surface cw-milestone"
                    style={{ '--card-accent': m.theme.accent }}
                  >
                    <div className="cw-milestone-orb" style={{ background: m.theme.core }} />
                    <div className="cw-milestone-body">
                      <div className="cw-milestone-meta">
                        <span>{m.sector}</span>
                        <span>·</span>
                        <span>{m.period}</span>
                        <span>·</span>
                        <span>{m.location}</span>
                      </div>
                      <h3 className="cw-milestone-title">{m.title}</h3>
                      <div className="cw-milestone-org">{m.organization}</div>

                      <div className="cw-tag-row">
                        {m.metrics.map((metric) => (
                          <span key={metric} className="cw-tag">
                            {metric}
                          </span>
                        ))}
                      </div>

                      <ul className="cw-bullets compact">
                        {m.highlights.map((h) => (
                          <li key={h}>{h}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* WORLD 05: ACHIEVEMENTS & CERTIFICATES */}
            {activeWorld.id === 'planet-achievements' && (
              <>
                <div className="cw-cp-grid">
                  {competitiveStats.map((st) => (
                    <div key={st.id} className="cw-surface cw-cp-card">
                      <div className="cw-cp-val" style={{ color: st.color }}>
                        {st.headline}
                      </div>
                      <div>
                        <div className="cw-cp-plat">{st.platform}</div>
                        <div className="cw-cp-sub" style={{ color: st.color }}>
                          {st.subtitle}
                        </div>
                        <div className="cw-cp-detail">{st.detail}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cw-impact-strip">
                  {impactMetrics.map((m) => (
                    <div key={m.label} className="cw-surface cw-impact-item">
                      <div className="cw-metric-val">
                        {m.prefix || ''}
                        {m.value.toFixed(m.decimals)}
                        {m.suffix}
                      </div>
                      <div className="cw-metric-label">{m.label}</div>
                      <div className="cw-metric-sub">{m.note}</div>
                    </div>
                  ))}
                </div>

                <div className="cw-certs-wrap">
                  <div className="cw-certs-head">
                    <div className="cw-certs-title-row">
                      <Award size={18} className="cw-certs-icon" />
                      <h3 className="cw-certs-heading">SELECTED CERTIFICATES</h3>
                    </div>
                    <a href={certificatesRepoUrl} target="_blank" rel="noreferrer" className="cw-certs-all">
                      <span>All Certificates on GitHub</span>
                      <ExternalLink size={13} />
                    </a>
                  </div>

                  <div className="cw-certs-grid">
                    {visibleCertificates.map((cert) => (
                      <a
                        key={cert.id}
                        href={cert.pdfUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="cw-surface cw-cert-card"
                        style={{ '--card-accent': cert.accent }}
                      >
                        <div className="cw-cert-top">
                          <span className="cw-cert-tag">{cert.tag}</span>
                          <span className="cw-cert-date">{cert.date}</span>
                        </div>
                        <h4 className="cw-cert-title">{cert.title}</h4>
                        <div className="cw-cert-issuer">{cert.issuer}</div>
                        <div className="cw-cert-link">
                          <span>View</span>
                          <ExternalLink size={12} />
                        </div>
                      </a>
                    ))}
                  </div>

                  {hiddenCertCount > 0 && (
                    <div className="cw-certs-more-wrap">
                      <button
                        type="button"
                        className="cw-certs-more-btn"
                        onClick={() => setShowAllCerts((prev) => !prev)}
                      >
                        {showAllCerts ? 'Show Less' : `More (${hiddenCertCount} more)`}
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* WORLD 06: CONTACT — NO button at bottom, just scroll down once more to launch back to About Me! */}
            {activeWorld.id === 'planet-contact' && (
              <>
                <div className="cw-contact-grid">
                  <button type="button" className="cw-surface cw-contact-tile" onClick={handleCopyEmail}>
                    {copied ? <Check size={20} /> : <Mail size={20} />}
                    <span className="cw-contact-k">
                      {copied ? 'COPIED' : 'EMAIL'} <Copy size={11} />
                    </span>
                    <span className="cw-contact-v">{profile.email}</span>
                  </button>

                  <a href={profile.phoneHref} className="cw-surface cw-contact-tile">
                    <Phone size={20} />
                    <span className="cw-contact-k">PHONE</span>
                    <span className="cw-contact-v">{profile.phone}</span>
                  </a>

                  <div className="cw-surface cw-contact-tile static">
                    <MapPin size={20} />
                    <span className="cw-contact-k">LOCATION</span>
                    <span className="cw-contact-v">{profile.location}</span>
                  </div>
                </div>

                <div className="cw-contact-socials">
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="cw-pill-btn">
                    <LinkedinIcon size={15} />
                    <span>LinkedIn</span>
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="cw-pill-btn">
                    <GithubIcon size={15} />
                    <span>GitHub</span>
                  </a>
                </div>

                <div className="cw-copyright">
                  © {CURRENT_YEAR} {profile.name} · All rights reserved
                </div>
              </>
            )}

            {/* Pure scroll cue at bottom — NO forced button! Even on Contact, just scroll down once more! */}
            <div className="cw-scroll-cue-line bottom" style={{ color: nextWorld ? nextWorld.accent : WORLDS[0].accent }}>
              <span className="cw-cue-star" style={{ '--cue-c': nextWorld ? nextWorld.accent : WORLDS[0].accent }} />
              <span>
                {nextWorld
                  ? `Scroll down to launch to ${nextWorld.title}`
                  : `Scroll down once more to return to ${WORLDS[0].title}`}
              </span>
              <ArrowDown size={13} />
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
