/* =============================================================
   EXPERIENCE & EDUCATION: the two tabs of the timeline in the
   About section. Newest first. `note` and `points` are optional.
   ============================================================= */
import type { ExperienceItem } from "../types";

/* ---------- Experience tab ---------- */
export const experience: ExperienceItem[] = [
  {
    when: "Aug 2026 - Jan 2027",
    title: "AI & Automation Specialist Intern",
    org: "bsport · Barcelona",
    note: "bsport makes software for fitness and wellness studios.",
    points: [
      "Built HubSpot workflows that give the billing team more accurate data, saving them 2 to 4 hours a day.",
      "Automated billing follow-up emails. The right contact, language and wording are picked automatically, saving 2 to 3 hours a day.",
      "Worked with Customer Success, Billing and team leads to find manual steps worth automating.",
    ],
  },
  {
    when: "Freelance",
    title: "Automation Developer",
    org: "Luxury leather-goods brand · Barcelona",
    note: "Built a tracker for viral fashion and bag videos in Barcelona, for the marketing team.",
    points: [
      "Collects each video's post time, views, likes, comments and caption, plus the creator's name and bio.",
      "Saves everything to Google Sheets.",
      "Replaced hours of manual searching every week, so the team can focus on other work.",
    ],
  },
];

/* ---------- Education tab ---------- */
export const education: ExperienceItem[] = [
  {
    when: "2025 - 2026",
    title: "MSc Computer Science",
    org: "Harbour.Space University · Barcelona",
  },
  {
    when: "2022 - 2025",
    title: "BSc Computer Science",
    org: "International Leadership University",
    note: "GPA 3.5/4.0. Certificate in Social Media & Online Advertising.",
  },
];
