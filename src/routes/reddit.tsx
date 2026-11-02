import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, ShieldCheck, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/brand-logo";
import { ClientInquiryForm } from "@/components/client-inquiry-form";
import { fixServices } from "@/lib/shop";
import { projects } from "@/lib/projects";

export const Route = createFileRoute("/reddit")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "Fixed-Price WordPress & WooCommerce Fixes — Naznin Kamal" },
      { name: "description", content: "Broken plugin, slow store, emails not sending? Fixed prices, clear turnaround, real case studies. Tell me the problem and get a quote." },
      { property: "og:title", content: "Fixed-Price WordPress Fixes — Naznin Kamal" },
      { property: "og:description", content: "I offer WordPress audits, WooCommerce fixes, and email automation repairs, with scope and pricing agreed before work begins." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/reddit" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "/reddit" }],
  }),
  component: RedditLanding,
});

const featuredSlugs = ["nittodokan", "growthscribe", "gogifte"];

const trust = [
  { icon: Wallet, text: "Price agreed before work starts" },
  { icon: Clock, text: "24–48 hours for email fixes; 2–3 days for audits" },
  { icon: ShieldCheck, text: "Backup before changes" },
];

function RedditLanding() {
  const [pick, setPick] = useState<{ key: number; message: string } | null>(null);
  const featured = featuredSlugs
    .map((s) => projects.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  function choose(name: string, price: string) {
    setPick({ key: Date.now(), message: `I'd like the "${name}" (${price}).\n\nWhat's wrong:\n\nMy site URL:\n` });
    document.getElementById("request")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-between gap-3 px-6 py-3">
          <Link to="/" className="transition-opacity hover:opacity-80"><BrandLogo /></Link>
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4" /> Home
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-4xl px-6 pb-12 pt-16 text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-primary">Hi from Reddit 👋</p>
        <h1 className="mt-4 text-4xl font-bold leading-tight text-foreground md:text-5xl">
          Your WordPress site is broken. I fix it for a fixed price.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-muted-foreground">
          I troubleshoot plugin conflicts, slow WooCommerce stores, and forms or emails that have stopped sending. With 4+ years of client work, I agree on the scope and price before starting.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {trust.map(({ icon: Icon, text }) => (
            <span key={text} className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm text-foreground">
              <Icon className="h-4 w-4 text-primary" /> {text}
            </span>
          ))}
        </div>
        <Button size="lg" className="mt-8" onClick={() => document.getElementById("fixes")?.scrollIntoView({ behavior: "smooth" })}>
          See prices <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </section>

      <section id="fixes" className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-bold text-foreground md:text-3xl">Fixed-price fixes</h2>
        <p className="mt-2 text-muted-foreground">Pick one — the request form below fills itself in.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {fixServices.map((f) => (
            <article key={f.slug} className="flex flex-col rounded-2xl border border-border bg-card p-6">
              <p className="font-mono text-xs uppercase tracking-wider text-primary">{f.category}</p>
              <h3 className="mt-2 text-lg font-semibold text-foreground">{f.name}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.tagline}</p>
              <ul className="mt-4 flex-1 space-y-2">
                {f.includes.map((i) => (
                  <li key={i} className="flex gap-2 text-sm text-foreground">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" /> {i}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex items-end justify-between border-t border-border pt-4">
                <div>
                  <p className="text-2xl font-bold text-foreground">{f.price}</p>
                  <p className="text-xs text-muted-foreground">{f.turnaround}</p>
                </div>
                <Button size="sm" onClick={() => choose(f.name, f.price)}>{f.cta}</Button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="text-2xl font-bold text-foreground md:text-3xl">Real sites I've worked on</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {featured.map((p) => {
            const shot = p.screenshots?.find((s) => s.image);
            return (
              <Link key={p.slug} to="/projects/$slug" params={{ slug: p.slug }}
                className="group overflow-hidden rounded-2xl border border-border bg-card transition hover:border-primary">
                {shot && <img src={shot.image} alt={shot.caption || p.name} loading="lazy" className="aspect-video w-full object-cover object-top" />}
                <div className="p-5">
                  <p className="font-mono text-xs text-primary">{p.type}</p>
                  <h3 className="mt-1 font-semibold text-foreground">{p.name}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.summary}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm text-primary">Read case study <ArrowRight className="h-4 w-4" /></span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="request" className="mx-auto max-w-3xl scroll-mt-8 px-6 py-12">
        <h2 className="text-2xl font-bold text-foreground md:text-3xl">Tell me what's broken</h2>
        <p className="mt-2 text-muted-foreground">I’ll review your request and confirm the scope, price, and payment terms before work begins. I work in Dhaka time (UTC+6) and accept Visa or bank transfer.</p>
        <div className="mt-6 rounded-2xl border border-border bg-card p-6">
          <ClientInquiryForm key={pick?.key ?? 0} defaultService="Something Else"
            defaultMessage={pick?.message ?? "Came from Reddit.\n\nWhat's wrong:\n\nMy site URL:\n"} />
        </div>
      </section>
    </main>
  );
}
