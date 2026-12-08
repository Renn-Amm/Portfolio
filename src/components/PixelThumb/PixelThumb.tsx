/* =============================================================
   PIXEL THUMB: default thumbnail for a project with no image.
   Draws a small monochrome pixel scene (night sky + stars + floor)
   with a project-related pixel icon in the middle.
   The same `seed` always gives the same stars.
   Usage: <PixelThumb art="robot" seed="AI Academic Advisor" />
   ============================================================= */
import { useEffect, useRef } from "react";
import { SPRITES, guessArt, type PixelArt } from "./sprites";
import { useTheme } from "../../hooks/useTheme";
import "./PixelThumb.css";

const W = 80; // canvas size in pixels (16:10, scaled up with CSS)
const H = 50;
const SCALE = 2; // each sprite pixel = 2×2 canvas pixels

/* night (dark theme) and day (light theme) palettes */
const PALETTES = {
  dark: {
    sprite: { "#": "#e6e6e6", "+": "#9a9a9a", "-": "#2c2c2c" } as Record<string, string>,
    sky: ["#0c0c0c", "#0e0e0e", "#111111", "#141414"],
    stars: ["#2e2e2e", "#4a4a4a", "#777777", "#b8b8b8"],
    floor: "#1a1a1a", floorLine: "#262626", dash: "#222222", shadow: "#101010",
  },
  light: {
    sprite: { "#": "#26262a", "+": "#8a8a84", "-": "#ecece8" } as Record<string, string>,
    sky: ["#f6f6f3", "#f1f1ee", "#ecece8", "#e6e6e1"],
    stars: ["#e2e2dd", "#d8d8d2", "#cdcdc6", "#c2c2bb"],
    floor: "#dcdcd6", floorLine: "#cfcfc9", dash: "#d2d2cc", shadow: "#c9c9c3",
  },
};

/** tiny deterministic random from a string */
function seeded(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

interface Props {
  art: PixelArt;
  seed: string;
  className?: string;
}

export function PixelThumb({ art, seed, className = "" }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const ctx = ref.current?.getContext("2d");
    if (!ctx) return;
    const P = PALETTES[theme];
    const rand = seeded(seed);
    const px = (x: number, y: number, c: string, w = 1, h = 1) => { ctx.fillStyle = c; ctx.fillRect(x, y, w, h); };

    // sky in stepped bands with a dithered edge
    const band = Math.ceil((H - 8) / P.sky.length);
    P.sky.forEach((c, i) => {
      px(0, i * band, c, W, band);
      if (i > 0) for (let x = i % 2; x < W; x += 2) px(x, i * band - 1, c);
    });

    // stars
    for (let i = 0; i < 26; i++) {
      const g = P.stars[Math.floor(rand() * 4)];
      px(Math.floor(rand() * W), Math.floor(rand() * (H - 14)), g);
    }

    // floor with dashes
    px(0, H - 8, P.floor, W, 8);
    px(0, H - 8, P.floorLine, W, 1);
    for (let x = Math.floor(rand() * 6); x < W; x += 7) px(x, H - 4, P.dash, 3, 1);

    // centred sprite, sitting on the floor, with a soft shadow
    const sprite = SPRITES[art];
    const sw = 16 * SCALE;
    const ox = Math.floor((W - sw) / 2);
    const oy = H - 8 - sw - 2;
    px(ox + 4, H - 8, P.shadow, sw - 8, 2);
    sprite.forEach((row, y) =>
      [...row].forEach((ch, x) => {
        const c = P.sprite[ch];
        if (c) px(ox + x * SCALE, oy + y * SCALE, c, SCALE, SCALE);
      }),
    );
  }, [art, seed, theme]);

  return <canvas ref={ref} className={`pixel-thumb ${className}`} width={W} height={H} aria-hidden="true" />;
}

/* ---------- Thumbnail: real image if given, otherwise pixel art ---------- */

interface ThumbProps {
  /** image path; leave empty to show pixel art */
  src?: string;
  /** pixel icon to use; guessed from `title` + `tags` when not set */
  art?: PixelArt;
  title: string;
  tags?: string[];
}

export function Thumbnail({ src, art, title, tags = [] }: ThumbProps) {
  if (src) return <img src={src} alt="" loading="lazy" width={1200} height={750} />;
  return <PixelThumb art={art ?? guessArt(`${title} ${tags.join(" ")}`)} seed={title} />;
}
