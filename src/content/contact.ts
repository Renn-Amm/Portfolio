/* =============================================================
   CONTACT: "03. Work with me". Services, how a project runs,
   then the contact form. Email and social links come from
   content/profile.ts.

   The form sends through FormSubmit (formsubmit.co), no account
   needed. The very first message triggers a one-time "activate"
   email to your inbox: click it once, then every message after
   that arrives normally. If sending fails, the form falls back to
   opening the visitor's email app.
   ============================================================= */

export const contactText = {
  title: "Work with me",
  subtitle: "Have a process that eats your team's time, or an app to build? Here's how I can help.",

  services: [
    {
      title: "Workflow automation",
      body: "CRM workflows, follow-up emails and data trackers in HubSpot, n8n or Zapier, so your team stops doing the same task by hand.",
    },
    {
      title: "AI features",
      body: "OpenAI or Claude added to a tool you already use, like chat assistants and recommendations that work with your real data.",
    },
    {
      title: "Web apps & APIs",
      body: "Full-stack apps from the React front-end to the Python or Node back-end and the database.",
    },
  ],

  steps: [
    { title: "Short call", body: "We go through the problem and what a good result looks like." },
    { title: "Small working version", body: "You see something real early, so we can adjust before building everything." },
    { title: "Build and hand over", body: "Finished, documented and easy for your team to run without me." },
  ],

  formIntro: "Tell me a bit about your project. I usually reply within a day.",
  side: "Open to freelance projects, collaborations and full-time roles.",
  formNote: "// goes straight to my inbox",
};

/** Where the form sends to. Change the email in content/profile.ts. */
export const formEndpoint = (email: string) => `https://formsubmit.co/ajax/${email}`;
