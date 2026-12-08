/* =============================================================
   Content types. TypeScript uses these to check src/content/*,
   so a missing or misspelt field fails the build.
   ============================================================= */

export interface Profile {
  name: string;
  email: string;
  github: string;
  linkedin: string;
  photo: string;
  repo: string;
  available: boolean;
  roles: string[];
  heroIntro: string;
  /** Paragraphs. **bold** is supported. */
  about: string[];
}

export interface Skill {
  /** Also the icon file name: public/assets/icons/<id>.svg */
  id: string;
  label: string;
}

export interface SkillGroup {
  group: string;
  items: Skill[];
}

export interface ExperienceItem {
  when: string;
  title: string;
  org: string;
  note?: string;
  points?: string[];
}

import type { PixelArt } from "./components/PixelThumb/sprites";

export interface Screenshot {
  src: string;
  caption: string;
}

export interface Project {
  id: string;
  title: string;
  kicker: string;
  summary: string;
  /** card image; leave out to show a pixel-art thumbnail instead */
  thumb?: string;
  /** pixel icon when there's no thumb: robot, bag, flow, chart, video, server, network, code (guessed if not set) */
  art?: PixelArt;
  /** screenshots in the pop-up; leave empty to show the pixel art */
  gallery?: Screenshot[];
  highlights: string[];
  /** Skill ids from content/skills.ts */
  stack: string[];
  /** null = private repo */
  repo: string | null;
  /** one line: the problem this solved (shown on the card) */
  problem?: string;
  /** one line: what changed thanks to it, ideally with a number */
  result?: string;
  /** live site link ("Live demo" button) */
  demo?: string;
  /** short demo video, e.g. a Loom or YouTube link ("Watch demo" button) */
  video?: string;
}

export interface SmallProject {
  title: string;
  note: string;
  stack: string[];
  /** optional link (GitHub or live) */
  link?: string;
}

/** Work shown as a text card (no screenshots): company work or code-only repos. */
export interface CaseStudy {
  title: string;
  context?: string;
  /** card image, e.g. "assets/img/projects/my-project.webp"; leave out to show pixel art */
  thumb?: string;
  /** pixel icon when there's no thumb (guessed from title + tags if not set) */
  art?: PixelArt;
  points: string[];
  stack: string[];
  /** GitHub URL; leave out for company work, null for a private repo */
  repo?: string | null;
  /** one line: the problem this solved (shown on the card) */
  problem?: string;
  /** one line: what changed thanks to it, ideally with a number */
  result?: string;
  /** live site link ("Live demo" button) */
  demo?: string;
  /** short demo video, e.g. a Loom or YouTube link ("Watch demo" button) */
  video?: string;
}

export interface Track {
  id: string;
  label: string;
  intro: string;
  /** Skill ids shown as pills under the intro */
  skills: string[];
  /** Project ids from content/projects.ts */
  projects: string[];
  cases: CaseStudy[];
  /** Show the "also built" list in this tab */
  showSmallProjects?: boolean;
}
