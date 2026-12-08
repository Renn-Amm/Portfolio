/* =============================================================
   PROFILE: who you are. Used by the Hero, About, Contact,
   Footer and the ⌘K menu.
   Tip: wrap words in **double asterisks** to make them bold.
   ============================================================= */
import type { Profile } from "../types";

export const profile: Profile = {
  name: "Aung Min Myat",
  email: "aungminmyat2212@gmail.com",
  github: "https://github.com/Renn-Amm",
  linkedin: "https://www.linkedin.com/in/aung-min-myat",
  photo: "assets/img/profile.webp",
  repo: "https://github.com/Renn-Amm/portfolio",

  // Shows the "available for new projects" line in the hero
  available: true,

  /* ---------- Hero ---------- */
  // These cycle with a typing effect under your name
  roles: ["AI Automation Developer", "AI Developer", "Full-Stack Developer"],
  heroIntro:
    "I build automations and AI features for business teams, and the web apps around them. Mostly React, TypeScript and Python.",

  /* ---------- About ---------- */
  about: [
    "I automate the manual work in a business and build the apps around it, from simple workflows to **AI features** and **full web apps**. I'm based in Barcelona and have an MSc in Computer Science from Harbour.Space University.",
    "Most of my projects begin with one question: what can I remove or simplify? Sometimes that's a workflow that gives a billing team back 2 to 4 hours a day. Sometimes it's a tracker that saves a brand from searching for content by hand every week, or an AI advisor that helps students pick courses and build a schedule without conflicts.",
    "I take time to understand the real problem, then I move quickly: a small working version first, then the details, because an automation that's 95% right still leaves someone fixing it by hand. When the plan or the tools change, I learn what's needed and keep going. I've done this on my own and in teams with developers, designers and people who have never written a line of code.",
    "My philosophy is simple: **Be curious.** Curiosity keeps me exploring new tools, ideas and technologies. I read and research a lot, and I like to stay up to date with the latest tech news.",
  ],
};
