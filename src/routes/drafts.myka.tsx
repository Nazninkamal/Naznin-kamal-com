import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, Mail, MousePointerClick, Send, Smartphone, Sparkles } from "lucide-react";

export const Route = createFileRoute("/drafts/myka")({
  head: () => ({
    meta: [
      { title: "Myka Perez — Email Designer (Draft Preview)" },
      { name: "description", content: "Draft preview of Myka Perez's upgraded email design portfolio." },
      { property: "og:title", content: "Myka Perez — Email Designer (Draft Preview)" },
      { property: "og:description", content: "Draft preview of an upgraded email design portfolio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  staticData: { sitemap: false },
  component: MykaDraft,
});

const NAV = [
  ["01", "Work", "work"],
  ["02", "About", "about"],
  ["03", "Services", "services"],
  ["04", "Approach", "approach"],
  ["05", "Contact", "contact"],
] as const;

const WORK = [
  { brand: "Skincare brand", type: "Welcome series", goal: "Turn new subscribers into first-time buyers", tag: "Klaviyo" },
  { brand: "Fashion retailer", type: "Product launch", goal: "Build excitement before a seasonal drop", tag: "Mailchimp" },
  { brand: "Coaching business", type: "Newsletter redesign", goal: "Make weekly emails easier to read on mobile", tag: "Flodesk" },
];

const SERVICES = [
  { title: "Email design", text: "On-brand campaign and newsletter designs that look sharp in every inbox." },
  { title: "Automated flows", text: "Welcome, abandoned cart and post-purchase sequences that keep working for you." },
  { title: "Template systems", text: "Reusable, editable templates so your team can send fast without breaking the design." },
  { title: "Audits & strategy", text: "A review of your current emails with clear, prioritised fixes." },
];

const STEPS = [
  ["Discover", "We talk about your brand, audience and goals."],
  ["Design", "I create the first designs and share them for feedback."],
  ["Build & test", "Every email is built and tested across devices and inboxes."],
  ["Launch", "Your emails go live, and we review what's working."],
];

const field =
  "w-full rounded-lg border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-primary focus:ring-2 focus:ring-primary/30";

function Section({ id, num, title, children }: { id: string; num: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-border py-20">
      <p className="font-mono text-xs tracking-widest text-primary">{num} / 05</p>
      <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">{title}</h2>
      <div className="mt-10">{children}</div>
    </section>
  );
}

function ContactForm() {
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const email = String(d.get("email") ?? "").trim();
    if (!String(d.get("name") ?? "").trim()) return setError("Please enter your name.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Please enter a valid email.");
    if (!String(d.get("message") ?? "").trim()) return setError("Please tell me about your project.");
    setError("");
    setSent(true);
  }
  if (sent)
    return (
      <div className="rounded-2xl border border-primary/40 bg-primary/10 p-8 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-primary" />
        <p className="mt-4 text-lg font-semibold text-foreground">Thanks — your message is on its way!</p>
        <p className="mt-2 text-sm text-muted-foreground">I'll reply within one to two business days.</p>
      </div>
    );
  return (
    <form onSubmit={onSubmit} className="space-y-4 rounded-2xl border border-border bg-card p-6 sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <input name="name" placeholder="Your name" className={field} maxLength={100} />
        <input name="email" type="email" placeholder="Email address" className={field} maxLength={255} />
      </div>
      <select name="type" className={field} defaultValue="Email design">
        {["Email design", "Automated flows", "Template system", "Audit & strategy", "Something else"].map((s) => (
          <option key={s}>{s}</option>
        ))}
      </select>
      <textarea name="message" rows={5} placeholder="Tell me about your brand and project" className={field} maxLength={2000} />
      {error && <p className="text-sm text-destructive">{error}</p>}
      <button className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90">
        Send message <Send className="h-4 w-4" />
      </button>
      <p className="text-center text-xs text-muted-foreground">Draft: messages will go straight to Myka's inbox in the final site.</p>
    </form>
  );
}

function MykaDraft() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-primary/15 px-4 py-2 text-center text-xs text-primary">
        Draft preview prepared by Naznin Kamal — content and images are placeholders
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="text-lg font-bold tracking-tight">Myka Perez<span className="text-primary">.</span></a>
          <nav className="hidden gap-6 md:flex">
            {NAV.map(([n, label, id]) => (
              <a key={id} href={`#${id}`} className="text-sm text-muted-foreground transition hover:text-foreground">
                <span className="mr-1 font-mono text-xs text-primary">{n}</span>{label}
              </a>
            ))}
          </nav>
          <a href="#contact" className="rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground">Let's talk</a>
        </div>
      </header>

      <main id="top" className="mx-auto max-w-6xl px-5">
        <section className="py-24 sm:py-32">
          <p className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            <Sparkles className="h-3.5 w-3.5 text-primary" /> Email designer & strategist
          </p>
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Emails people actually <span className="text-primary">open, read and click.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            I design on-brand campaigns and automated flows that turn subscribers into loyal customers.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#work" className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
              See my work <ArrowRight className="h-4 w-4" />
            </a>
            <a href="#contact" className="rounded-lg border border-border px-6 py-3 text-sm font-semibold">Start a project</a>
          </div>
        </section>

        <Section id="work" num="01" title="Selected work">
          <div className="grid gap-6 md:grid-cols-3">
            {WORK.map((w) => (
              <article key={w.brand} className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary/50">
                <div className="flex aspect-[4/3] items-end justify-center gap-3 bg-muted/40 p-5">
                  <div className="h-full w-2/3 rounded-t-lg border border-border bg-background/80 p-3">
                    <div className="h-3 w-1/2 rounded bg-primary/60" />
                    <div className="mt-3 h-16 rounded bg-muted" />
                    <div className="mt-2 h-2 w-full rounded bg-muted" />
                    <div className="mt-1 h-2 w-4/5 rounded bg-muted" />
                  </div>
                  <div className="h-3/4 w-1/4 rounded-t-lg border border-border bg-background/80 p-1.5">
                    <div className="h-8 rounded bg-muted" />
                  </div>
                </div>
                <div className="p-5">
                  <p className="font-mono text-xs text-primary">{w.tag}</p>
                  <h3 className="mt-2 font-semibold">{w.brand} — {w.type}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Goal: {w.goal}</p>
                  <p className="mt-3 text-xs text-muted-foreground/70">Results added once you share them</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="about" num="02" title="About me">
          <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
            <div className="aspect-square rounded-2xl border border-border bg-muted/40" aria-label="Photo placeholder" />
            <div className="space-y-4 text-muted-foreground">
              <p>Hi, I'm Myka. I help brands use email to build real relationships with their audience — not just send more messages.</p>
              <p>Every design starts with your goal, whether that's a first sale, a repeat purchase, or a loyal reader. Then I make it look beautiful in every inbox.</p>
              <div className="flex flex-wrap gap-6 pt-4">
                <span className="flex items-center gap-2 text-sm"><Mail className="h-4 w-4 text-primary" /> Campaigns</span>
                <span className="flex items-center gap-2 text-sm"><MousePointerClick className="h-4 w-4 text-primary" /> Flows</span>
                <span className="flex items-center gap-2 text-sm"><Smartphone className="h-4 w-4 text-primary" /> Mobile-first</span>
              </div>
            </div>
          </div>
        </Section>

        <Section id="services" num="03" title="Services">
          <div className="grid gap-4 sm:grid-cols-2">
            {SERVICES.map((s, i) => (
              <div key={s.title} className="rounded-2xl border border-border bg-card p-6">
                <p className="font-mono text-xs text-primary">0{i + 1}</p>
                <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="approach" num="04" title="My approach">
          <ol className="grid gap-4 md:grid-cols-4">
            {STEPS.map(([t, d], i) => (
              <li key={t} className="rounded-2xl border border-border p-6">
                <span className="text-3xl font-bold text-primary/70">{i + 1}</span>
                <h3 className="mt-3 font-semibold">{t}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{d}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="contact" num="05" title="Let's work together">
          <div className="grid gap-10 md:grid-cols-[1fr_1.3fr]">
            <p className="text-muted-foreground">Tell me about your brand and what you'd like your emails to do. I'll get back to you with ideas and next steps.</p>
            <ContactForm />
          </div>
        </Section>
      </main>
      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">© Myka Perez</footer>
    </div>
  );
}
