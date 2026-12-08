/* =============================================================
   Content entry point. Components import from here.
   You normally only edit the files next to this one;
   the helpers below are derived automatically.
   ============================================================= */
import { projects } from "./projects";
import { skillGroups, tagLabels } from "./skills";
import type { Project } from "../types";

export { profile } from "./profile";
export { skillGroups } from "./skills";
export { experience, education } from "./experience";
export { projects, smallProjects } from "./projects";
export { tracks, workText } from "./work";
export { contactText, formEndpoint } from "./contact";

/** skill/tag id → display label, e.g. "react" → "React" */
export const skillLabel: Record<string, string> = {
  ...tagLabels,
  ...Object.fromEntries(skillGroups.flatMap((g) => g.items.map((s) => [s.id, s.label]))),
};

/** project id → project */
export const projectById: Record<string, Project> = Object.fromEntries(projects.map((p) => [p.id, p]));
