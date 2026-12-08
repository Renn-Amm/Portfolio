/* =============================================================
   PIXEL SCENE: a small pixel-art landscape drawn on a tiny
   canvas and scaled up, so every pixel stays crisp.
   - Dark theme: night. Stars twinkle, the moon's reflection
     shimmers and a shooting star passes now and then.
   - Light theme: day. Clouds drift, birds fly by and the sun's
     rays shimmer on the water.
   Change the look with the constants and palettes below.
   ============================================================= */
import { useEffect, useRef } from "react";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { useTheme } from "../../hooks/useTheme";
import "./PixelScene.css";

/* ---------- Settings ---------- */
const W = 320; // canvas size in "pixels" (scaled up with CSS)
const H = 120;
const HORIZON = 92; // y where the water starts
const MOON = { x: 196, y: 44, r: 9 }; // also where the sun sits in the day scene
const STAR_COUNT = 60;
const FRAME_MS = 160; // animation speed (lower = faster)

/* ---------- Palettes ---------- */
const NIGHT = {
  sky: ["#0a0a0a", "#0c0c0c", "#0f0f0f", "#121212", "#151515"],
  star: ["#2a2a2a", "#4a4a4a", "#7a7a7a", "#cfcfcf"],
  moon: "#d9d9d9",
  moonShade: "#b5b5b5",
  glow: "#1d1d1d",
  farHills: "#1a1a1a",
  nearHills: "#121212",
  trees: "#0b0b0b",
  water: "#0b0b0b",
  waterLine: "#161616",
  reflect: ["#8a8a8a", "#cfcfcf"],
};

const DAY: typeof NIGHT = {
  sky: ["#eef3f6", "#e8eff4", "#e2ebf1", "#dce6ee", "#d6e2eb"], // soft day blue
  star: ["#ffffff", "#ffffff", "#ffffff", "#ffffff"], // not drawn by day
  moon: "#f5c542", // sun
  moonShade: "#e8a317",
  glow: "#f7e3a4",
  farHills: "#d6d6d0",
  nearHills: "#c7c7c0",
  trees: "#a8a8a1",
  water: "#e4e4df",
  waterLine: "#d2d2cc",
  reflect: ["#f0c75e", "#f8de94"],
};
const CLOUD = { body: "#ffffff", shade: "#c9d3db" };
const BIRD = "#5f5f59";

// cloud shapes: "#" = cloud, "+" = shaded underside
const CLOUDS = [
  ["...####.....", ".#########..", "############", "++++++++++++"],
  ["..####...", ".#######.", "#########", "+++++++++"],
  ["....###.......", "..########.##.", ".############.", "##############", "++++++++++++++"],
  [".##..", "#####", "+++++"],
  ["...###......", ".#######.##.", "############", "++++++++++++"],
  ["..###.", "######", "++++++"],
];
// where each cloud floats: [shape, y, start x, speed, scale]. Bigger, slower clouds feel closer.
const CLOUD_LAYOUT: [number, number, number, number, number][] = [
  [0, 34, 20, 0.22, 2],
  [1, 52, 140, 0.32, 2],
  [2, 28, 250, 0.16, 2],
  [3, 44, 80, 0.45, 1],
  [4, 60, 200, 0.26, 2],
  [5, 38, 300, 0.5, 1],
  [3, 66, 30, 0.38, 1],
  [1, 30, 60, 0.28, 2],
];

/** small deterministic random, so the scene looks the same on every load */
function seeded(seed: number) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** a jagged ridge line: one height per x column */
function ridge(rand: () => number, base: number, amp: number, smooth: number): number[] {
  const pts: number[] = [];
  let y = base, v = 0;
  for (let x = 0; x < W; x++) {
    v = v * smooth + (rand() - 0.5) * amp;
    y = Math.max(base - amp * 6, Math.min(base + amp * 2, y + v));
    pts.push(Math.round(y));
  }
  return pts;
}

export function PixelScene() {
  const ref = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const day = theme === "light";
    const C = day ? DAY : NIGHT;
    const rand = seeded(7);
    const px = (x: number, y: number, color: string, w = 1, h = 1) => {
      ctx.fillStyle = color;
      ctx.fillRect(x, y, w, h);
    };

    /* ---------- static layout (computed once) ---------- */
    const stars = Array.from({ length: STAR_COUNT }, () => ({
      x: Math.floor(rand() * W),
      y: Math.floor(rand() * (HORIZON - 28)),
      level: Math.floor(rand() * 4),
      phase: rand() * Math.PI * 2,
      big: rand() > 0.93,
    }));
    const far = ridge(rand, 70, 1.4, 0.92);
    const near = ridge(rand, 82, 1.1, 0.85);
    const trees = Array.from({ length: 26 }, () => ({ x: Math.floor(rand() * W), h: 5 + Math.floor(rand() * 7) }));

    /* ---------- drawing ---------- */
    const drawSky = () => {
      const band = Math.ceil(HORIZON / C.sky.length);
      C.sky.forEach((color, i) => px(0, i * band, color, W, band));
      // dithered edge between bands for a retro gradient
      for (let i = 1; i < C.sky.length; i++) {
        for (let x = (i % 2); x < W; x += 2) px(x, i * band - 1, C.sky[i]);
      }
    };

    // day: drifting clouds (wrap around the scene)
    const drawClouds = (t: number, front: boolean) => {
      CLOUD_LAYOUT.forEach(([i, y, x0, speed, k]) => {
        if ((k === 2) !== front) return; // small clouds behind the sun, big ones in front
        const shape = CLOUDS[i];
        const w = shape[0].length * k;
        const x = Math.round(((x0 + t * speed) % (W + w)) - w);
        const bob = Math.round(Math.sin(t * 0.05 + x0) * 0.6);
        shape.forEach((row, r) => [...row].forEach((ch, c) => {
          if (ch === "#") px(x + c * k, y + bob + r * k, CLOUD.body, k, k);
          else if (ch === "+") px(x + c * k, y + bob + r * k, CLOUD.shade, k, 1);
        }));
      });
    };

    // day: a small flock flying right to left, wings flapping
    // two flocks at different heights and speeds, plus a lone bird
    const FLOCKS = [
      { birds: [[0, 0], [7, -4], [9, 4], [16, 1], [18, -6]], y: 40, speed: 1.6, offset: 0 },
      { birds: [[0, 0], [6, 3], [12, -2]], y: 58, speed: 1.1, offset: 180 },
      { birds: [[0, 0]], y: 34, speed: 2.2, offset: 90 },
    ];
    const drawBirds = (t: number) => {
      FLOCKS.forEach(({ birds, y: fy, speed, offset }, f) => {
        const cycle = W + 80;
        const bx = W + 30 - ((t * speed + offset) % cycle);
        const by = fy + Math.round(Math.sin(t * 0.15 + f) * 3);
        birds.forEach(([dx, dy], i) => {
          const up = (Math.floor(t / 2) + i + f) % 2 === 0;
          const x = Math.round(bx + dx), y = by + dy;
          if (up) { px(x, y, BIRD); px(x + 1, y + 1, BIRD); px(x + 2, y, BIRD); }
          else { px(x, y + 1, BIRD); px(x + 1, y, BIRD); px(x + 2, y + 1, BIRD); }
        });
      });
    };

    // little sparkles on the water that come and go
    const sparkles = Array.from({ length: 14 }, () => ({ x: Math.floor(rand() * W), y: HORIZON + 3 + Math.floor(rand() * (H - HORIZON - 6)), phase: Math.floor(rand() * 12) }));
    const drawSparkles = (t: number) => {
      sparkles.forEach(({ x, y, phase }) => { if ((t + phase) % 12 < 3) px(x, y, "#ffffff", 2, 1); });
    };

    // day: sun rays that alternate, so the sun seems to shimmer
    const drawRays = (t: number) => {
      const { x, y, r } = MOON;
      for (let a = 0; a < 8; a++) {
        if ((a + Math.floor(t / 3)) % 2) continue;
        const ang = (a * Math.PI) / 4;
        for (let d = r + 3; d <= r + 6; d++) px(x + Math.round(Math.cos(ang) * d), y + Math.round(Math.sin(ang) * d), C.moonShade);
      }
    };

    const drawMoon = () => {
      const { x, y, r } = MOON;
      for (let dy = -r - 3; dy <= r + 3; dy++) {
        for (let dx = -r - 3; dx <= r + 3; dx++) {
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d <= r) px(x + dx, y + dy, day ? (d > r - 1.5 ? C.moonShade : C.moon) : dx - dy * 0.4 < -r * 0.45 ? C.moonShade : C.moon); // sun rim / moon's shaded edge
          else if (d <= r + 3 && (dx + dy) % 2 === 0) px(x + dx, y + dy, C.glow); // dithered glow
        }
      }
      // craters (moon only)
      if (!day) [[1, -4, 2, 2], [3, 2, 3, 2], [-2, 3, 2, 1], [5, -1, 1, 1]].forEach(([dx, dy, w, h]) => px(x + dx, y + dy, C.moonShade, w, h));
    };

    const drawLand = () => {
      for (let x = 0; x < W; x++) px(x, far[x], C.farHills, 1, HORIZON - far[x]);
      for (let x = 0; x < W; x++) px(x, near[x], C.nearHills, 1, HORIZON - near[x]);
      // pixel pine trees on the near hills
      trees.forEach(({ x, h }) => {
        const base = near[Math.min(W - 1, x)];
        for (let i = 0; i < h; i++) {
          const half = Math.floor((h - i) / 2.5);
          px(x - half, base - i, C.trees, half * 2 + 1, 1);
        }
      });
    };

    const drawWater = (t: number) => {
      px(0, HORIZON, C.water, W, H - HORIZON);
      for (let y = HORIZON + 2; y < H; y += 3) {
        const offset = (y * 7 + Math.floor(t / 2)) % 24;
        for (let x = offset; x < W; x += 24) px(x, y, C.waterLine, 6, 1);
      }
      // moon reflection: short flickering dashes under the moon
      for (let y = HORIZON + 1, i = 0; y < H - 2; y += 2, i++) {
        const spread = 2 + Math.floor(i / 2);
        const wobble = Math.round(Math.sin(t * 0.6 + i) * 1.5);
        const len = Math.max(1, spread * 2 - (i % 3));
        const color = (i + t) % 4 === 0 ? C.reflect[1] : C.reflect[0];
        if ((i + t) % 5 !== 0) px(MOON.x - Math.floor(len / 2) + wobble, y, color, len, 1);
      }
    };

    const drawStars = (t: number) => {
      stars.forEach((s) => {
        const tw = Math.sin(t * 0.35 + s.phase);
        const level = Math.max(0, Math.min(3, s.level + (tw > 0.7 ? 1 : tw < -0.7 ? -1 : 0)));
        px(s.x, s.y, C.star[level]);
        if (s.big && level >= 2) { // little "+" sparkle
          px(s.x - 1, s.y, C.star[level - 2]); px(s.x + 1, s.y, C.star[level - 2]);
          px(s.x, s.y - 1, C.star[level - 2]); px(s.x, s.y + 1, C.star[level - 2]);
        }
      });
    };

    // occasional shooting star: a short diagonal streak
    const drawShootingStar = (t: number) => {
      const cycle = t % 90;
      if (cycle > 14) return;
      const sx = 40 + ((Math.floor(t / 90) * 97) % 160) + cycle * 4;
      const sy = 8 + cycle * 2;
      for (let i = 0; i < 6; i++) px(sx - i * 2, sy - i, C.star[Math.max(0, 3 - Math.floor(i / 2))], 2, 1);
    };

    const draw = (t: number) => {
      drawSky();
      if (day) {
        drawClouds(t, false);
        drawRays(t);
        drawMoon();
        drawClouds(t, true);
        if (!reduced) drawBirds(t);
      } else {
        drawStars(t);
        if (!reduced) drawShootingStar(t);
        drawMoon();
      }
      drawLand();
      drawWater(t);
      if (day && !reduced) drawSparkles(t);
    };

    /* ---------- animation loop (stepped, for a retro feel) ---------- */
    if (reduced) {
      draw(0);
      return;
    }
    let frame = 0;
    let last = 0;
    let raf = 0;
    const loop = (now: number) => {
      if (now - last >= FRAME_MS) {
        last = now;
        draw(frame++);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [reduced, theme]);

  return <canvas ref={ref} className="pixel-scene" width={W} height={H} aria-hidden="true" />;
}
