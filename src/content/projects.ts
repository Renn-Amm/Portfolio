/* =============================================================
   PROJECTS: the cards in the Work section.

   Each project needs:
   - a thumbnail and gallery images in public/assets/img/projects/
   - `stack`: skill ids from content/skills.ts
   - `repo`: GitHub URL, or null for a private repo
   - `demo` (optional): live URL, which adds a "Live" link
   Then add its `id` to a tab in content/work.ts.
   ============================================================= */
import type { Project, SmallProject } from "../types";

export const projects: Project[] = [
  {
    id: "dmar",
    title: "D-Mar-Learn",
    kicker: "Full-stack web app",
    summary:
      "English-learning site with video lessons, vocabulary games, a premium tier, Google login and an admin dashboard.",
    thumb: "assets/img/projects/dmar-thumb.webp",
    gallery: [
      { src: "assets/img/projects/dmar-1.webp", caption: "Home page" },
      { src: "assets/img/projects/dmar-2.webp", caption: "Hangman vocabulary game" },
      { src: "assets/img/projects/dmar-3.webp", caption: "Word scramble game" },
      { src: "assets/img/projects/dmar-4.webp", caption: "Course catalogue" },
    ],
    highlights: [
      "Flask and SQLAlchemy back-end, served with Gunicorn.",
      "Google login with Authlib. Premium lessons are locked for free users.",
      "Admin dashboard to search users and manage premium access.",
      "Hangman and word scramble games in JavaScript.",
    ],
    stack: ["python", "flask", "sql", "javascript", "htmlcss"],
    repo: "https://github.com/Renn-Amm/D-Mar-Learn",
  },
  {
    id: "habit-flow",
    title: "Habit Flow",
    kicker: "Web app · Team project",
    summary:
      "Habit tracker with a daily task list, mood check-ins, a streak calendar and settings.",
    thumb: "assets/img/projects/habit-flow-thumb.webp",
    gallery: [
      { src: "assets/img/projects/habit-flow-1.webp", caption: "Landing page" },
      { src: "assets/img/projects/habit-flow-2.webp", caption: "Dashboard: tasks, calendar and mood check-in" },
      { src: "assets/img/projects/habit-flow-3.webp", caption: "Profile settings" },
      { src: "assets/img/projects/habit-flow-4.webp", caption: "Login with email or Google" },
    ],
    highlights: [
      "I built the front-end in React 18 and Vite, with 11 pages.",
      "Google sign-in with Firebase Auth.",
      "Built in about 6 weeks with a designer and back-end developers.",
    ],
    stack: ["react", "javascript", "tailwind", "htmlcss"],
    repo: "https://github.com/Renn-Amm/Habitify",
  },
  {
    id: "progress-tracker",
    title: "Progress Tracker",
    kicker: "Full-stack web app",
    summary:
      "Habit tracker where your habits grow a virtual plant. Also has a mood journal, tasks, a calendar and a vision board.",
    thumb: "assets/img/projects/progress-path-thumb.webp",
    gallery: [
      { src: "assets/img/projects/progress-path-1.webp", caption: "Reminders: month/week/day/agenda calendar views" },
    ],
    highlights: [
      "React and TypeScript front-end with shadcn/ui and React Query.",
      "Express API, with Supabase for the database, login and file storage.",
      "Mood journal with 8 moods and a focus timer.",
      "Vision board with letters you can lock until a future date, and group challenges.",
    ],
    stack: ["typescript", "react", "tailwind", "express", "supabase", "postgresql"],
    repo: "https://github.com/Renn-Amm/Progress-Tracker",
  },
];

/* Smaller projects without screenshots: the "also built" list. */
export const smallProjects: SmallProject[] = [
  { title: "Adventure Time", note: "Roguelike game in Pygame with random dungeons, turn-based fights and levelling", stack: ["python"], link: "https://github.com/Renn-Amm/Adventure-time" },
  { title: "Distributed File System", note: "File storage that splits and copies files across servers, based on GFS. Group project", stack: ["python", "fastapi"], link: "https://github.com/Renn-Amm/distributed-file-system" },
  { title: "Music Player", note: "Android app in Java with playlists and playback controls", stack: ["android"] },
  { title: "Food Ordering App", note: "Android app in Java with menus, a cart and checkout", stack: ["android"] },
  { title: "This portfolio", note: "React, TypeScript and Vite, deployed with GitHub Actions", stack: ["typescript", "react"], link: "https://github.com/Renn-Amm/portfolio" },
];
