import { defaultPageTitles } from "@/lib/homepage-content";
import { pageMeta } from "@/lib/site-content";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Code2, Linkedin, Mail } from "lucide-react";
import { UpworkIcon } from "@/components/upwork-icon";
import { BrandLogo } from "@/components/brand-logo";
import { PortfolioProjects } from "@/components/portfolio-projects";

export const Route = createFileRoute("/case-studies")({
  staticData: { sitemap: true },
  head: ({ matches }) => {
    const m = pageMeta(matches, "caseStudies", defaultPageTitles.caseStudies);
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
  component: CaseStudies,
});

function CaseStudies() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border/60 bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link to="/" className="transition-opacity hover:opacity-80">
            <BrandLogo />
          </Link>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" /> Home
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="grid-bg relative overflow-hidden">
        <div className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[42rem] -translate-x-1/2 rounded-full bg-primary/15 blur-3xl" />
        <div className="mx-auto max-w-6xl px-6 py-16 text-center md:py-20">
          <p className="font-mono text-sm text-primary">// case studies</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight md:text-5xl">
            My work, <span className="gradient-text">in detail</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Every site below is live. Each write-up covers what the client
            needed, how I approached the work, and what I checked along the way.
          </p>
        </div>
      </section>

      <PortfolioProjects />

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight">
          Have a project <span className="gradient-text">in mind?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Tell me what you're building and I'll tell you exactly how I'd approach
          it — no obligation.
        </p>
        <Link to="/" hash="contact" className="btn-primary mt-8 inline-flex px-7 py-3.5">
          Get in touch
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <p className="font-display font-bold text-foreground">
            Naznin <span className="text-primary">Kamal</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <Link to="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
            <Link to="/shop" className="transition-colors hover:text-foreground">
              Shop
            </Link>
            <a
              href="mailto:najninkamalrimi@gmail.com"
              aria-label="Email me"
              title="Email me"
              className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-primary"
            >
              <Mail className="size-4" aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/naznin-kamal"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              title="LinkedIn profile"
              className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-primary"
            >
              <Linkedin className="size-4" aria-hidden="true" />
            </a>
            <a
              href="https://www.upwork.com/freelancers/~0151d9bc959e1a3cd6?mp_source=share"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Upwork profile"
              title="Upwork profile"
              className="inline-flex size-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/50 hover:bg-accent hover:text-primary"
            >
              <UpworkIcon className="size-4" />
            </a>
          </div>
        </div>
        <p className="mx-auto max-w-6xl border-t border-border px-6 py-6 text-center text-sm text-muted-foreground md:text-left">
          <Code2 className="mr-1.5 inline size-4 shrink-0 align-text-bottom" aria-hidden="true" />
          Built with passion — WordPress · Elementor · Gutenberg · Shopify · Wix
        </p>
      </footer>
    </div>
  );
}
