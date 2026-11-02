import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Code2,
  Gauge,
  Server,
  Sparkles,
  Workflow,
  Wrench,
} from "lucide-react";
import { useContent } from "@/lib/site-content";

export type ServiceGroup = {
  slug: string;
  icon: typeof BarChart3;
  name: string;
  desc: string;
  intro: string;
  items: string[];
  deliverables: string[];
  idealFor: string[];
  featured?: boolean;
};

// Order matters: the WordPress & Shopify build comes first, then the work that
// supports it, then the additional capabilities. AI Automation stays flagged as
// featured, but sits after the core offering rather than leading it.
export const serviceGroups: ServiceGroup[] = [
  {
    slug: "design-ui-ux",
    icon: Code2,
    name: "WordPress & Shopify Website Development",
    desc: "Business sites and online stores built on WordPress and Shopify — Elementor and Gutenberg layouts, WooCommerce checkouts, and the design work behind them.",
    intro:
      "WordPress and Shopify are where I do my deepest work. I take a business from a blank page to a live site: layout and content structure in Figma or Canva, then a WordPress build customised with Elementor or Gutenberg, a WooCommerce store, a Shopify storefront, or a custom HTML, CSS, JavaScript, or React interface. Wix builds and GoGifte's Claude-built React interface sit in the same group when a project needs them.",
    items: [
      "WordPress",
      "WooCommerce",
      "Elementor",
      "Gutenberg blocks",
      "Shopify Liquid",
      "Wix",
      "Figma & Canva",
      "UI & UX design",
      "Responsive design",
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Tailwind CSS",
      "Bootstrap",
      "Material UI",
      "Claude-assisted development",
    ],
    deliverables: [
      "WordPress pages customised with Elementor or Gutenberg, or a WooCommerce storefront layout scoped to your store",
      "Shopify Liquid theme sections and storefront setup",
      "Page layouts in Figma or Canva, with clear navigation and content structure",
      "Custom logo with colour and file variations (PNG, SVG)",
      "Working pages that adapt to mobile, tablet, and desktop screens",
      "Custom HTML, CSS, JavaScript, or React interfaces, with Material UI, Bootstrap, or Tailwind CSS where appropriate",
      "A Wix website tailored to the agreed design when WordPress or Shopify isn't the right fit",
      "Interactive elements such as menus, sliders, and tabs",
      "Cross-browser checks on Chrome, Firefox, Safari, and Edge",
      "A clear handover of the agreed designs and website changes",
    ],
    idealFor: [
      "Business and portfolio websites needing a WordPress build or redesign",
      "WooCommerce and Shopify stores needing clearer shopping layouts",
      "New brands needing an identity and a first website",
      "Design-to-website conversions and landing pages",
      "Custom React or affiliate-product interfaces",
    ],
  },
  {
    slug: "performance-security",
    icon: Gauge,
    name: "Performance & Security",
    desc: "Faster pages, safer sites, and a foundation that search engines can read.",
    intro:
      "I improve loading speed, strengthen security, and make your site easier for search engines to understand.",
    items: ["Speed optimization", "Web security", "Basic SEO"],
    deliverables: [
      "Before-and-after page speed report",
      "Image compression, caching, and code clean-up",
      "Security hardening, updates, and backup setup",
      "Basic SEO: titles, descriptions, headings, and sitemap",
      "List of recommended next steps",
    ],
    idealFor: ["Slow-loading websites", "Sites that were hacked or feel unsafe", "Pages not showing up on Google"],
  },
  {
    slug: "analytics-tracking",
    icon: BarChart3,
    name: "Analytics & Tracking",
    desc: "I set up analytics and tracking so you can see where visitors come from and what they do on your site.",
    intro:
      "I configure analytics to track the visits, clicks, and form submissions that matter to your business, helping you make decisions based on reliable data.",
    items: ["Google Tag Manager", "Google Search Console", "Bing Webmaster Tools", "GA4", "Microsoft Clarity"],
    deliverables: [
      "Google Tag Manager container installed and organised",
      "GA4 property with key events (forms, clicks, purchases) configured",
      "Google Search Console and Bing Webmaster Tools verified, sitemaps submitted",
      "Microsoft Clarity heatmaps and session recordings enabled",
      "Short handover note explaining where to find each report",
    ],
    idealFor: ["New websites going live", "Sites with broken or missing tracking", "Owners who want to see where leads come from"],
  },
  {
    slug: "backend-integrations",
    icon: Server,
    name: "Backend & Integrations",
    desc: "Server-side logic and third-party connections that make a site do more than display content.",
    intro:
      "I add functionality and connect the tools your business already uses, so your website can do more than display information.",
    items: ["PHP", "API integration", "Shopify Liquid"],
    deliverables: [
      "Custom PHP functions and WordPress tweaks",
      "Third-party API connections (CRMs, forms, payment, email tools)",
      "Shopify Liquid theme edits and custom sections",
      "Testing of every connection before handover",
    ],
    idealFor: ["Sites that need a feature no plugin offers", "Shopify stores needing theme changes", "Connecting forms to business tools"],
  },
  {
    slug: "support-workflow",
    icon: Wrench,
    name: "Support & Workflow",
    desc: "Day-to-day upkeep, fixes, and the tidy habits that keep a site easy to change.",
    intro:
      "I provide ongoing help with fixes and changes, and keep your setup organised so your site is easier and safer to update.",
    items: ["Troubleshooting", "Debugging with browser dev tools", "Hosting & cPanel", "Git & GitHub"],
    deliverables: [
      "Diagnosis and fix of errors, broken layouts, or plugin conflicts",
      "Hosting, domain, email, and cPanel setup or migration",
      "Version control with Git and GitHub",
      "Clear explanation of what was wrong and how it was fixed",
    ],
    idealFor: ["Sites with errors or a broken layout", "Moving to new hosting", "Owners wanting a reliable go-to developer"],
  },
  {
    slug: "ai-automation",
    icon: Workflow,
    name: "AI Automation",
    desc: "GoHighLevel and Make.com systems that capture leads, follow up, and update your tools without manual work.",
    intro:
      "I connect the tools your business already uses through GoHighLevel and Make.com, helping you capture leads, send follow-ups, and reduce manual data entry.",
    items: [
      "GoHighLevel (GHL)",
      "Make.com scenarios",
      "AI chat & voice assistants",
      "CRM pipelines",
      "Email & SMS follow-up",
      "Webhook & API connections",
    ],
    deliverables: [
      "GoHighLevel setup: pipelines, calendar, forms, and funnel stages",
      "Contact tagging and lead scoring so hot leads get picked up first",
      "Email and SMS follow-up sequences with sensible timing and tone",
      "Make.com scenarios that move data between your forms, CRM, sheets, and invoicing tools",
      "AI chat or voice assistant that answers common questions and books calls",
      "A written walkthrough of your automations so you can adjust or pause them",
    ],
    idealFor: [
      "Agencies and consultants juggling leads across several tools",
      "Sites that collect leads but never follow up properly",
      "Owners paying people to move data between apps",
    ],
    featured: true,
  },
];

export const serviceGroupNames = serviceGroups.map((g) => g.name);

// Editable copy (everything except the icon) — the admin panel saves this shape.
export type EditableServiceGroup = Omit<ServiceGroup, "icon">;
export const defaultServiceContent: EditableServiceGroup[] = serviceGroups.map(({ icon: _icon, ...rest }) => rest);
const iconBySlug: Record<string, ServiceGroup["icon"]> = Object.fromEntries(serviceGroups.map((g) => [g.slug, g.icon]));

export function resolveServiceGroups(list: EditableServiceGroup[]): ServiceGroup[] {
  return list.map((g) => ({ ...g, icon: iconBySlug[g.slug] ?? Sparkles }));
}

export function useServiceGroups(): ServiceGroup[] {
  return resolveServiceGroups(useContent("services", defaultServiceContent));
}

/** Service names for the inquiry form — always matches the live services list. */
export function useServiceGroupNames(): string[] {
  return useServiceGroups().map((g) => g.name);
}

export function ServicesOffered() {
  const groups = useServiceGroups();
  return (
    <section id="services" className="scroll-mt-20 border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="font-mono text-sm text-primary">// services available</p>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">
          What you can <span className="gradient-text">hire me for</span>
        </h2>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          WordPress and Shopify are where I do my deepest work — a business
          site, a WooCommerce store, or a Shopify storefront, built and
          customised by me. Design, frontend engineering, Wix builds, analytics,
          and AI automation are additional capabilities, on their own or
          alongside a website.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <Link
              key={group.name}
              to="/services/$slug"
              params={{ slug: group.slug }}
              className={`card-glow card-hover group flex flex-col rounded-2xl border p-6 ${
                group.featured
                  ? "border-primary/45 bg-gradient-to-b from-accent/60 to-card"
                  : "border-border bg-card"
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                  <group.icon className="size-5" />
                </div>
                <h3 className="font-display text-lg font-bold leading-tight">{group.name}</h3>
              </div>
              {group.featured && (
                <span className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[11px] tracking-wider text-primary uppercase">
                  <Sparkles className="size-3" /> Most requested
                </span>
              )}
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{group.desc}</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-secondary-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
              <span className="mt-auto inline-flex items-center gap-1 pt-5 text-sm font-medium text-primary">
                View details <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>

        <Link
          to="/services/$slug"
          params={{ slug: "ai-automation" }}
          className="card-glow card-hover group mt-8 flex flex-col gap-6 overflow-hidden rounded-3xl border border-primary/40 bg-gradient-to-br from-accent/70 via-card to-card p-7 md:flex-row md:items-center md:justify-between"
        >
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
              <Sparkles className="size-6" />
            </div>
            <div>
              <p className="font-mono text-xs tracking-widest text-primary uppercase">
                featured · ai automation
              </p>
              <h3 className="mt-2 font-display text-xl font-bold leading-snug md:text-2xl">
                Put the busywork on autopilot with{" "}
                <span className="gradient-text">GoHighLevel</span> and{" "}
                <span className="gradient-text">Make.com</span>
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
                Leads land in one place, get tagged and scored, and receive the
                right follow-up automatically — while your forms, CRM, sheets,
                and invoices stay in sync.
              </p>
            </div>
          </div>
          <div className="flex shrink-0 flex-col items-start gap-3 md:items-end">
            <div className="flex flex-wrap gap-2">
              {["GHL", "Make.com", "AI assistants"].map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-primary/30 bg-background/60 px-3 py-1 font-mono text-xs text-accent-foreground"
                >
                  {t}
                </span>
              ))}
            </div>
            <span className="btn-primary px-5 py-2.5 text-sm">
              See what I automate <ArrowRight className="size-4" />
            </span>
          </div>
        </Link>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-accent/40 px-6 py-5">
          <p className="text-sm text-muted-foreground">
            Not sure which of these you actually need? Tell me the problem, not the tool.
          </p>
          <a href="#contact" className="btn-primary px-6 py-3 text-sm">
            Discuss your project <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
