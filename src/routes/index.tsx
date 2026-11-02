import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Blocks,
  Bot,
  Braces,
  CalendarClock,
  Code2,
  Gauge,
  Globe,
  Layers,
  LayoutTemplate,
  Linkedin,
  Mail,
  Menu,
  Send,
  Server,
  ShoppingBag,
  Store,
  Wrench,
  X,
} from "lucide-react";
import heroImage from "@/assets/hero-workspace.jpg";
import { RealProjects } from "@/components/real-projects";
import { ClientInquiryForm } from "@/components/client-inquiry-form";
import { CalendlyBooking } from "@/components/calendly-booking";
import { ProjectAdvisor } from "@/components/project-advisor";
import { WorkingTerms } from "@/components/client-perspectives";
import { BusinessGrowthArticle } from "@/components/business-growth-article";
import { ServicesOffered } from "@/components/services-offered";
import { UpworkIcon } from "@/components/upwork-icon";
import { BrandLogo } from "@/components/brand-logo";
import { pageMeta, useContent } from "@/lib/site-content";
import { defaultAbout, defaultCapabilities, defaultExperience, defaultHero, defaultMarquee, defaultPageTitles, defaultSkills, defaultStats } from "@/lib/homepage-content";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: ({ matches }) => {
    const m = pageMeta(matches, "home", defaultPageTitles.home);
    return {
      meta: [
        { title: m.title },
        { name: "description", content: m.description },
        { property: "og:title", content: m.title },
        { property: "og:description", content: m.description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Index,
});

// Icons are matched by the exact skill/capability name, so the admin panel can
// edit the wording without needing a code change.
const iconByName: Record<string, typeof Layers> = {
  WordPress: Layers,
  WooCommerce: ShoppingBag,
  Elementor: LayoutTemplate,
  Gutenberg: Blocks,
  Shopify: Store,
  "Wix Studio & Velo": Globe,
  "Frontend Engineering": Braces,
  "PHP & Integrations": Server,
  "AI Automation": Bot,
  "Analytics & SEO": BarChart3,
  "Performance & Security": Gauge,
  "DevOps & Workflow": Wrench,
};

const navLinks = [
  { href: "#live-work", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Experience" },
  { href: "#about", label: "About" },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [advisorPick, setAdvisorPick] = useState<{ service?: string; message?: string; n: number }>({ n: 0 });
  const [contactChoice, setContactChoice] = useState<"inquiry" | "booking" | null>(null);

  useEffect(() => {
    if (advisorPick.n > 0) setContactChoice("inquiry");
  }, [advisorPick.n]);
  const withIcon = (s: { name: string; desc: string }) => ({ ...s, icon: iconByName[s.name] ?? Code2 });
  const skills = useContent("skills", defaultSkills).map(withIcon);
  const capabilities = useContent("capabilities", defaultCapabilities).map(withIcon);
  const experience = useContent("experience", defaultExperience);
  const stats = useContent("stats", defaultStats);
  const marqueeItems = useContent("marquee", defaultMarquee);
  const hero = { ...defaultHero, ...useContent("hero", defaultHero) };
  const about = { ...defaultAbout, ...useContent("about", defaultAbout) };

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-primary/20 bg-card/90 shadow-lg backdrop-blur-xl">
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="transition-opacity hover:opacity-80">
            <BrandLogo />
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-foreground/85 md:flex">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="transition-colors hover:text-primary">
                {l.label}
              </a>
            ))}
            <Link to="/shop" className="transition-colors hover:text-primary">
              Shop
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <a href="#contact" className="btn-primary hidden px-5 py-2 text-sm md:inline-flex">
              Hire me
            </a>
            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((v) => !v)}
              className="flex size-10 items-center justify-center rounded-lg border border-border text-foreground md:hidden"
            >
              {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
        {menuOpen && (
          <div className="border-t border-border/60 bg-background/95 px-6 py-4 backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {l.label}
                </a>
              ))}
              <Link
                to="/shop"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                Shop
              </Link>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="btn-primary mt-2 justify-center px-5 py-2.5 text-sm"
              >
                Hire me
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="grid-bg relative overflow-hidden pt-16">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
        <div className="pointer-events-none absolute top-40 -right-32 h-72 w-72 rounded-full bg-chart-2/10 blur-3xl" />
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-2 md:py-32">
          <div className="animate-fade-up">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-accent px-3.5 py-1.5 font-mono text-xs text-accent-foreground">
              <span className="relative flex size-1.5">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex size-1.5 rounded-full bg-primary" />
              </span>
              {hero.badge}
            </p>
            <h1 className="font-display text-4xl font-bold leading-[1.08] tracking-tight md:text-6xl">
              {hero.firstName} <span className="gradient-text">{hero.lastName}</span>
            </h1>
            <p className="mt-4 font-display text-2xl font-bold leading-snug text-foreground md:text-3xl">
              {hero.role}
            </p>
            <p className="mt-2 font-mono text-sm tracking-wide text-primary">{hero.roleDetail}</p>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
              {hero.intro}
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
               <a href="#live-work" className="btn-primary px-7 py-3.5">
                 Explore projects <ArrowRight className="size-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-7 py-3.5 font-semibold text-card-foreground backdrop-blur transition-all hover:-translate-y-0.5 hover:border-primary/50"
              >
                Get in touch
              </a>
            </div>
          </div>
          <div className="animate-fade-up relative" style={{ animationDelay: "150ms" }}>
            <div className="card-glow overflow-hidden rounded-2xl border border-border">
              <img
                src={heroImage}
                alt="Developer workspace with code on screen"
                width={1600}
                height={900}
                className="aspect-video w-full object-cover"
              />
            </div>
            <div className="card-glow absolute -bottom-6 -left-6 rounded-xl border border-border bg-card/90 px-5 py-4 backdrop-blur">
              <p className="font-mono text-xs text-muted-foreground">{hero.floatingLabel}</p>
              <p className="mt-1 font-display font-bold text-primary">{hero.floatingText}</p>
            </div>
          </div>
        </div>

        {/* Marquee */}
        <div className="mask-fade-x overflow-hidden border-y border-border/60 py-5">
          <div className="animate-marquee flex w-max items-center gap-10">
            {[...marqueeItems, ...marqueeItems].map((item, i) => (
              <span
                key={i}
                className="flex items-center gap-10 font-display text-sm font-semibold tracking-widest text-muted-foreground/70 uppercase"
              >
                {item}
                <span className="size-1 rounded-full bg-primary/50" />
              </span>
            ))}
          </div>
        </div>
      </section>

      <BusinessGrowthArticle />

      {/* Stats */}
      <section className="border-b border-border bg-card/50">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-6 py-14 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="gradient-text font-display text-4xl font-bold md:text-5xl">{s.value}</p>
              <p className="mt-2 text-sm text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      <RealProjects />

      {/* Skills */}
      <section id="skills" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <p className="font-mono text-sm text-primary">// what I do</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
          WordPress &amp; Shopify, <span className="gradient-text">and what sits around them</span>
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          These are the platforms I build on most, and the ones I would be hired
          for above all others.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="card-glow card-hover group rounded-2xl border border-border bg-card p-6"
            >
              <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                <skill.icon className="size-6" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold">{skill.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{skill.desc}</p>
            </div>
          ))}
        </div>

        <h3 className="mt-16 font-display text-xl font-bold">Also part of the toolkit</h3>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          Additional capabilities you can hire me for on their own, or alongside
          a WordPress or Shopify build.
        </p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((cap) => (
            <li
              key={cap.name}
              className="flex items-start gap-3 rounded-xl border border-border bg-card/50 p-4"
            >
              <cap.icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <span>
                <span className="block font-display text-sm font-bold">{cap.name}</span>
                <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{cap.desc}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <ServicesOffered />

      {/* Work */}
      <section id="work" className="scroll-mt-20 border-y border-border bg-card/30">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <p className="font-mono text-sm text-primary">// professional journey</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
            Professional experience
          </h2>
          <a href="https://linkedin.com/in/naznin-kamal" target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-sm text-primary hover:underline">
            LinkedIn profile <ArrowUpRight className="size-4" />
          </a>
          <div className="mt-12 space-y-4">
            {experience.map((p, i) => (
              <div
                key={p.title}
                className="card-glow card-hover group flex flex-col gap-3 rounded-2xl border border-border bg-card p-6 md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-start gap-5">
                  <span className="font-mono text-sm text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-mono text-xs text-primary">{p.tag}</p>
                    <h3 className="mt-1 flex items-center gap-2 font-display text-lg font-bold">
                      {p.title}
                      <ArrowUpRight className="size-4 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                    </h3>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground md:max-w-xs md:text-right">
                  {p.result}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
        <div className="grid items-start gap-12 md:grid-cols-2">
          <div>
            <p className="font-mono text-sm text-primary">// about me</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
              {about.heading}{" "}
              <span className="gradient-text">{about.highlight}</span>
            </h2>
          </div>
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            {about.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
             <div className="border-l-2 border-primary pl-4">
               <h3 className="font-display font-bold text-foreground">Education</h3>
               <p className="mt-2 text-sm">{about.educationDegree}</p>
               <p className="mt-1 text-sm">{about.educationSchool}</p>
               <p className="mt-2 font-mono text-xs text-primary">{about.educationStatus}</p>
             </div>
          </div>
        </div>
      </section>


      <WorkingTerms />

      {/* Contact */}
      <section id="contact" className="grid-bg relative scroll-mt-20 overflow-hidden border-t border-border">
        <div className="pointer-events-none absolute -bottom-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
        <div className="mx-auto max-w-3xl px-6 py-28 text-center">
          <Globe className="mx-auto size-10 text-primary" />
          <h2 className="mt-6 font-display text-3xl font-bold tracking-tight md:text-5xl">
            Let's <span className="gradient-text">connect</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Tell me what you need — a WordPress site, a WooCommerce or Shopify
            store, or a fix to something that already exists. Wix builds,
            frontend work, and automations are welcome too. I read every message
            myself and tell you honestly whether I'm the right fit.
          </p>
        </div>
        <div className="relative mx-auto -mt-16 px-4 sm:px-6">
          <ProjectAdvisor
            onUseInquiry={(service, message) =>
              setAdvisorPick((p) => ({ service, message, n: p.n + 1 }))
            }
            onBook={() => setContactChoice("booking")}
          />
        </div>
        <div id="inquiry-form" className="relative mx-auto max-w-6xl scroll-mt-24 px-4 pb-28 sm:px-6">
          {contactChoice === null ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setContactChoice("inquiry")}
                className="rounded-2xl border border-border bg-card p-6 text-left transition-colors hover:border-primary/50"
              >
                <span className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <Send className="size-5 text-primary" />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold">Send a project inquiry</span>
                    <span className="block text-sm text-muted-foreground">
                      Share the details and I'll reply by email.
                    </span>
                  </span>
                </span>
                <span className="btn-primary mt-5 inline-block px-4 py-2 text-sm">Open form</span>
              </button>
              <button
                type="button"
                onClick={() => setContactChoice("booking")}
                className="rounded-2xl border border-border bg-card p-6 text-left transition-colors hover:border-primary/50"
              >
                <span className="flex items-center gap-3">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
                    <CalendarClock className="size-5 text-primary" />
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold">Prefer to talk? Book a time</span>
                    <span className="block text-sm text-muted-foreground">
                      Free 30-minute call — pick a slot on the calendar.
                    </span>
                  </span>
                </span>
                <span className="btn-primary mt-5 inline-block px-4 py-2 text-sm">Open calendar</span>
              </button>
            </div>
          ) : contactChoice === "inquiry" ? (
            <div className="mx-auto max-w-xl">
              <ClientInquiryForm
                key={advisorPick.n}
                defaultService={advisorPick.service}
                defaultMessage={advisorPick.message}
              />
              <button
                type="button"
                onClick={() => setContactChoice(null)}
                className="mx-auto mt-5 block text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                ← Show both options
              </button>
            </div>
          ) : (
            <div id="booking-calendar" className="scroll-mt-24">
              <CalendlyBooking autoOpen />
              <button
                type="button"
                onClick={() => setContactChoice(null)}
                className="mx-auto mt-5 block text-xs text-muted-foreground transition-colors hover:text-foreground"
              >
                ← Show both options
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-accent/40">
        <div className="mx-auto max-w-6xl px-6 py-12 text-sm text-muted-foreground">
          <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr] md:gap-8">
            <div className="text-center md:text-left">
              <p className="font-display text-xl font-bold text-foreground">
                <BrandLogo markClassName="size-9" textClassName="text-xl" />
              </p>
              <p className="mx-auto mt-3 max-w-xs leading-relaxed md:mx-0">
                I build fast, modern WordPress and Shopify websites for growing
                businesses — plus the design, tracking, and automations behind them.
              </p>
            </div>

            <nav aria-label="Footer" className="text-center md:text-left">
              <p className="font-mono text-xs uppercase tracking-widest text-foreground/70">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5">
                <li>
                  <Link to="/case-studies" className="transition-colors hover:text-primary">
                    Case studies
                  </Link>
                </li>
                <li>
                  <Link to="/shop" className="transition-colors hover:text-primary">
                    Shop
                  </Link>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-primary">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#live-work" className="transition-colors hover:text-primary">
                    Projects
                  </a>
                </li>
              </ul>
            </nav>

            <div className="text-center md:text-left">
              <p className="font-mono text-xs uppercase tracking-widest text-foreground/70">
                Connect
              </p>
              <div className="mt-4 flex items-center justify-center gap-3 md:justify-start">
                <a
                  href="mailto:najninkamalrimi@gmail.com"
                  aria-label="Email me"
                  title="Email me"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-primary"
                >
                  <Mail className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="https://www.linkedin.com/in/naznin-kamal"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn profile"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-primary"
                >
                  <Linkedin className="size-4" aria-hidden="true" />
                </a>
                <a
                  href="https://www.upwork.com/freelancers/~0151d9bc959e1a3cd6?mp_source=share"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Upwork profile"
                  title="Upwork profile"
                  className="inline-flex size-10 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-primary"
                >
                  <UpworkIcon className="size-4" />
                </a>
              </div>
              <p className="mt-4 text-xs">I review every inquiry personally</p>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center gap-2 border-t border-border pt-6 text-xs sm:flex-row sm:justify-between">
            <p>© {new Date().getFullYear()} Naznin Kamal. All rights reserved.</p>
            <p>
              <Code2 className="mr-1.5 inline size-4 shrink-0 align-text-bottom" aria-hidden="true" />
              Built with passion — WordPress · Elementor · Gutenberg · Shopify · Wix
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
