/* =============================================================
   WORK TABS: AI Development / Automation & Data / Full-Stack & Backend.

   Each tab shows: intro text → tool pills → project cards with
   screenshots (by id, from content/projects.ts) → case cards
   (text-only work, below) → "also built" list (optional).

   Case cards are for work without screenshots: company work or
   code-only repos. Give `repo` a GitHub URL to show a "Code" link,
   or `null` to show "Private repo".
   ============================================================= */
import type { CaseStudy, Track } from "../types";

/* ---------- AI Development ---------- */

const aiCases: CaseStudy[] = [
  {
    title: "AI Academic Advisor",
    context: "Harbour.Space University · Personal project",
    problem: "Students plan courses by hand and miss prerequisites and schedule clashes.",
    result: "One chat that suggests courses and builds a schedule with no conflicts.",
    points: [
      "Course advisor chat built on the OpenAI API. Falls back to basic answers when no API key is set.",
      "Recommends courses based on skill gaps, prerequisites and grade trends.",
      "Schedule builder that catches time conflicts and exports to a calendar.",
      "FastAPI back-end with JWT login and SQLAlchemy, Streamlit front-end, runs in Docker.",
    ],
    stack: ["openai", "prompt", "python", "fastapi", "streamlit", "docker"],
    repo: null, // private: make it public on GitHub, then put "https://github.com/Renn-Amm/Academic-Advisor" here
  },
];

/* ---------- Automation & Data ---------- */

const automationCases: CaseStudy[] = [
  {
    title: "HubSpot workflow automation",
    context: "Internship · bsport",
    problem: "The billing team pulled data and wrote follow-up emails by hand every day.",
    result: "2 to 4 hours a day saved on billing data, and 2 to 3 more on follow-ups.",
    points: [
      "HubSpot workflows that keep billing data accurate without manual checks.",
      "Follow-up emails sent with the right contact, language and wording.",
      "Built with Customer Success, Billing and team leads.",
    ],
    stack: ["hubspot"],
  },
  {
    title: "Siman: shops inside Telegram",
    context: "Personal product · Telegram Mini App",
    problem: "Small sellers on Telegram had no simple way to run a proper shop there.",
    result: "A merchant gets a working store just by connecting their bot.",
    points: [
      "Customers order in a Telegram Mini App. Merchants manage products, orders, vouchers and reports in a dashboard.",
      "Groups customers automatically (new, repeat, high value, inactive) so merchants can message each group.",
      "Laravel 12 and React with TypeScript. Login uses Telegram's signed data, so there are no passwords.",
    ],
    stack: ["php", "laravel", "react", "typescript", "tailwind", "telegram"],
    repo: null, // private: make it public, then put "https://github.com/Renn-Amm/telegram_mini_app" here
  },
  {
    title: "Anomaly detection & data pipeline",
    context: "Personal project",
    problem: "Bad sensor data can slip into reports without anyone noticing.",
    result: "Every batch is checked and scored before it's used. 49 tests, 91% coverage.",
    points: [
      "FastAPI service that checks batches of sensor data with four anomaly checks: Z-score, IQR, value range and time gaps.",
      "Scores data quality (nulls, duplicates, out of range) as pass, warn or fail, and saves the results.",
      "CI runs tests, linting, security checks and Docker builds.",
    ],
    stack: ["python", "fastapi", "sqlalchemy", "pytest", "docker", "github-actions"],
    repo: "https://github.com/Renn-Amm/ai-anomaly-pipeline",
  },
  {
    title: "Viral content tracker",
    context: "Freelance · Luxury leather-goods brand, Barcelona",
    problem: "The marketing team searched for viral videos and creators by hand every week.",
    result: "Hours of manual searching replaced, with everything landing in Google Sheets.",
    points: [
      "Finds viral videos about bags and fashion in Barcelona.",
      "Saves each video's stats and caption, plus creator names and bios.",
    ],
    stack: ["gsheets"], // ← add "n8n" or "zapier", whichever you used
  },
];

/* ---------- Full-Stack & Backend ---------- */

const fullstackCases: CaseStudy[] = [
  {
    title: "Resilient API client",
    context: "Harbour.Space · Backend course",
    problem: "An API that fails on purpose: rate limits, server errors and timeouts.",
    result: "A clean 1,000-row CSV, with every failure retried or logged.",
    points: [
      "Client for an API that fails on purpose. Stays under its rate limit and waits when it gets a 429.",
      "Retries server errors and timeouts, and writes a clean 1,000-row CSV.",
      "Built twice, with threads and with asyncio, to compare the two.",
    ],
    stack: ["python", "httpx", "asyncio"],
    repo: "https://github.com/Renn-Amm/HW1-The-Faulty-Server",
  },
  {
    title: "Gossip protocol simulator",
    context: "Harbour.Space · Blockchain course",
    problem: "Which gossip strategy spreads a message fastest on different networks?",
    result: "Push, pull and hybrid compared on 3 network shapes, averaged over 5 runs.",
    points: [
      "Simulates 100 nodes spreading a message with push, pull and hybrid gossip on different network shapes.",
      "Runs each setup 5 times and plots the results, with a written report.",
      "Can also run as real processes over UDP, with Docker Compose.",
    ],
    stack: ["python", "docker"],
    repo: "https://github.com/Renn-Amm/CS414-Fundamentals-of-Blockchain",
  },
];

/* ---------- Tabs ---------- */

export const tracks: Track[] = [
  {
    id: "ai",
    label: "AI Development",
    intro: "Apps that use the OpenAI and Claude APIs: writing prompts, getting usable answers back and putting them into a product.",
    skills: ["openai", "claude", "prompt", "python", "fastapi"],
    projects: [],
    cases: aiCases,
  },
  {
    id: "automation",
    label: "Automation & Data",
    intro: "Workflows in HubSpot, n8n and Zapier, Telegram bots, and data pipelines that cut manual work.",
    skills: ["hubspot", "n8n", "zapier", "gsheets", "python", "fastapi"],
    projects: [],
    cases: automationCases,
  },
  {
    id: "fullstack",
    label: "Full-Stack & Backend",
    intro: "Web apps and back-end services with React, TypeScript, Python, Node and SQL.",
    skills: ["typescript", "react", "python", "flask", "fastapi", "postgresql"],
    projects: ["progress-tracker", "dmar", "habit-flow"],
    cases: fullstackCases,
    showSmallProjects: true,
  },
];

/* ---------- Section text ---------- */

export const workText = {
  subtitle: "What I work on, the tools I use and the projects.",
  empty: {
    title: "Built for real teams",
    body: "This work was for companies, so there's no public code. Happy to talk through it on a call.",
    cta: "Ask me about it",
  },
};
