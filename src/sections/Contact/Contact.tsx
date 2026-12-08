/* =============================================================
   CONTACT: "05. Work with me".
   1. What I can help with (3 services)
   2. How a project runs (3 steps)
   3. Contact form + direct links
   The form sends through FormSubmit (see content/contact.ts). If
   that fails, it opens the visitor's email app instead.
   Text comes from content/contact.ts; email/links from profile.ts.
   ============================================================= */
import { useState, type FormEvent } from "react";
import { contactText, formEndpoint, profile } from "../../content";
import { CopyIcon, GitHubIcon, LinkedInIcon, MailIcon } from "../../components/Icons";
import { SectionTitle } from "../../components/SectionTitle";
import "./Contact.css";

interface Props {
  onCopyEmail: () => void;
  notify: (message: string) => void;
}

type Field = "name" | "email" | "message";
type Status = "idle" | "sending" | "sent";
const EMPTY_FORM: Record<Field, string> = { name: "", email: "", message: "" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact({ onCopyEmail, notify }: Props) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [honey, setHoney] = useState(""); // hidden field: bots fill it, people don't
  const [invalid, setInvalid] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<Status>("idle");

  const update = (field: Field, value: string) => {
    setForm((f) => ({ ...f, [field]: value }));
    setInvalid((i) => ({ ...i, [field]: false }));
    if (status === "sent") setStatus("idle");
  };

  const openMailApp = (name: string, email: string, message: string) => {
    const subject = encodeURIComponent(`Hello from ${name}`);
    const body = encodeURIComponent(`${message}\n\n${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    const errors = { name: !name, email: !EMAIL_PATTERN.test(email), message: !message };
    setInvalid(errors);
    if (errors.name || errors.email || errors.message) {
      notify("Please fill in all fields");
      return;
    }
    if (honey) return; // a bot filled the hidden field

    setStatus("sending");
    try {
      const res = await fetch(formEndpoint(profile.email), {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: `Portfolio: message from ${name}`,
          _replyto: email,
          _template: "table",
          _captcha: "false",
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.success === "false" || data.success === false) throw new Error("send failed");
      setStatus("sent");
      setForm(EMPTY_FORM);
      notify("Message sent. I'll get back to you soon.");
    } catch {
      setStatus("idle");
      notify("Couldn't send it here, opening your email app instead…");
      openMailApp(name, email, message);
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <SectionTitle num="05" title={contactText.title} subtitle={contactText.subtitle} />

        {/* ---------- 1. What I can help with ---------- */}
        <div className="services reveal">
          {contactText.services.map((s, i) => (
            <article className="service" key={s.title}>
              <span className="service__num mono">0{i + 1}</span>
              <h3 className="service__title">{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </div>

        {/* ---------- 2. How a project runs ---------- */}
        <h3 className="sub__title reveal">// how it works</h3>
        <ol className="steps reveal">
          {contactText.steps.map((step) => (
            <li key={step.title}>
              <strong>{step.title}</strong>
              <span>{step.body}</span>
            </li>
          ))}
        </ol>

        {/* ---------- 3. Form + direct links ---------- */}
        <div className="contact">
          <form className="reveal" onSubmit={submit} noValidate>
            <p className="contact__intro">{contactText.formIntro}</p>
            <div className="contact__field">
              <label htmlFor="cf-name" className="mono">name</label>
              <input id="cf-name" autoComplete="name" value={form.name} onChange={(e) => update("name", e.target.value)} aria-invalid={!!invalid.name} />
            </div>
            <div className="contact__field">
              <label htmlFor="cf-email" className="mono">email</label>
              <input id="cf-email" type="email" autoComplete="email" value={form.email} onChange={(e) => update("email", e.target.value)} aria-invalid={!!invalid.email} />
            </div>
            <div className="contact__field">
              <label htmlFor="cf-message" className="mono">message</label>
              <textarea id="cf-message" rows={5} value={form.message} onChange={(e) => update("message", e.target.value)} aria-invalid={!!invalid.message} />
            </div>
            <input className="contact__honey" tabIndex={-1} autoComplete="off" aria-hidden="true" value={honey} onChange={(e) => setHoney(e.target.value)} name="_honey" />
            <button type="submit" className="btn btn--solid" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : status === "sent" ? "Sent ✓" : "Send message"}
            </button>
            <p className="contact__note mono dim" aria-live="polite">
              {status === "sent" ? "// thanks, it's in my inbox" : contactText.formNote}
            </p>
          </form>

          <aside className="contact__side reveal">
            <p>{contactText.side}</p>

            <div className="contact__email">
              <a href={`mailto:${profile.email}`} className="mono">{profile.email}</a>
              <button className="icon-btn icon-btn--sm" onClick={onCopyEmail} aria-label="Copy email address"><CopyIcon /></button>
            </div>

            <div className="contact__links">
              <a href={profile.github} target="_blank" rel="noopener" className="text-link"><GitHubIcon /> GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noopener" className="text-link"><LinkedInIcon /> LinkedIn</a>
              <a href={`mailto:${profile.email}`} className="text-link"><MailIcon /> Email</a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
