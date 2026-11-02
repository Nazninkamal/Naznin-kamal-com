import { defaultPageTitles } from "@/lib/homepage-content";
import { pageMeta } from "@/lib/site-content";
import { BrandLogo } from "@/components/brand-logo";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Blocks,
  Check,
  Globe,
  Mail,
  Package,
  Server,
  ShoppingBag,
  Stethoscope,
  Store,
  Wrench,
} from "lucide-react";
import {
  affiliatePicks as defaultAffiliatePicks,
  fixServices as defaultFixServices,
  requestMailto,
  shopProducts as defaultShopProducts,
} from "@/lib/shop";
import { useContent } from "@/lib/site-content";

export const Route = createFileRoute("/shop")({
  staticData: { sitemap: true },
  head: ({ matches }) => {
    const m = pageMeta(matches, "shop", defaultPageTitles.shop);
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
  component: Shop,
});

const categoryIcon = {
  "WordPress Theme": Store,
  "WordPress Plugin": Blocks,
  "Shopify Section": ShoppingBag,
} as const;

const affiliateIcon = {
  Domain: Globe,
  Hosting: Server,
  "Email & Tools": Mail,
} as const;

const fixIcon = {
  "Email Automation": Wrench,
  WordPress: Stethoscope,
  WooCommerce: Package,
} as const;

function Shop() {
  const shopProducts = useContent("shop_products", defaultShopProducts);
  const fixServices = useContent("fix_services", defaultFixServices);
  const affiliatePicks = useContent("affiliate_picks", defaultAffiliatePicks);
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
        <div className="mx-auto max-w-6xl px-6 py-20 text-center md:py-28">
          <p className="font-mono text-sm text-primary">// shop</p>
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight md:text-5xl">
            Themes, plugins & <span className="gradient-text">trusted tools</span>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Ready-made digital products built from real client work, fixed-price
            help when something is already broken — plus the domain and hosting
            services I recommend and use myself.
          </p>
        </div>
      </section>

      {/* Products */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-center gap-3">
          <Package className="size-5 text-primary" />
          <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
            Digital products
          </h2>
        </div>
        <p className="mt-2 max-w-xl text-sm text-muted-foreground">
          Custom themes, plugins, and Shopify sections — built, tested, and
          documented by me.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {shopProducts.map((p) => {
            const Icon = categoryIcon[p.category];
            return (
              <article
                key={p.slug}
                className="card-glow card-hover flex flex-col rounded-2xl border border-border bg-card p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon className="size-6" />
                  </div>
                  <span
                    className={`rounded-full border px-3 py-1 font-mono text-xs ${
                      p.status === "Available"
                        ? "border-primary/40 bg-accent text-accent-foreground"
                        : "border-border bg-secondary text-muted-foreground"
                    }`}
                  >
                    {p.status}
                  </span>
                </div>
                <p className="mt-4 font-mono text-xs text-primary">{p.category}</p>
                <h3 className="mt-1 font-display text-xl font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.tagline}</p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.description}
                </p>
                <ul className="mt-4 mb-6 space-y-2">
                  {p.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between border-t border-border pt-6">
                  <p className="font-display text-2xl font-bold">
                    {p.price}
                  </p>
                  {p.status === "Available" ? (
                    <a
                      href={p.paymentUrl ?? requestMailto(p.name, p.price)}
                      {...(p.paymentUrl
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="btn-primary px-5 py-2.5 text-sm"
                    >
                      Buy now
                    </a>
                  ) : (
                    <a
                      href={requestMailto(p.name, p.price)}
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-semibold transition-all hover:border-primary/50"
                    >
                      Notify me
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <p className="mt-6 text-sm text-muted-foreground">
          Need something custom?{" "}
          <Link to="/" hash="contact" className="text-primary hover:underline">
            Tell me what you're building
          </Link>{" "}
          and I'll send you a quote.
        </p>
      </section>

      {/* Fix & audit services */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex items-center gap-3">
            <Wrench className="size-5 text-primary" />
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              Fix &amp; audit services
            </h2>
          </div>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Already live and already broken? I repair email automations that
            stopped firing, run a full check-up on WordPress sites, and write product descriptions
            and upload WooCommerce listings — then tell you exactly what was
            wrong or what I did.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {fixServices.map((s) => {
              const Icon = fixIcon[s.category];
              return (
                <article
                  key={s.slug}
                  className="card-glow card-hover flex flex-col rounded-2xl border border-border bg-card p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                      <Icon className="size-6" />
                    </div>
                    <span className="rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground">
                      {s.turnaround}
                    </span>
                  </div>
                  <p className="mt-4 font-mono text-xs text-primary">{s.category}</p>
                  <h3 className="mt-1 font-display text-xl font-bold">{s.name}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{s.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {s.description}
                  </p>
                  <ul className="mt-4 mb-6 space-y-2">
                    {s.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-center justify-between border-t border-border pt-6">
                    <p className="font-display text-2xl font-bold">{s.price}</p>
                    <a
                      href={s.paymentUrl ?? requestMailto(s.name, s.price)}
                      {...(s.paymentUrl
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="btn-primary px-5 py-2.5 text-sm"
                    >
                      {s.cta}
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Not sure which one you need?{" "}
            <Link to="/" hash="contact" className="text-primary hover:underline">
              Send me the site or the automation
            </Link>{" "}
            and I'll help you choose the right service before we agree on the work.
          </p>
        </div>
      </section>

      {/* Affiliate picks */}
      <section className="border-y border-border bg-card/30">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex items-center gap-3">
            <Server className="size-5 text-primary" />
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              Domain & hosting picks
            </h2>
          </div>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Explore the official domain and hosting provider websites. If a
            link is later replaced with an affiliate link, I may earn a
            commission from qualifying purchases.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {affiliatePicks.map((a) => {
              const Icon = affiliateIcon[a.category];
              return (
                <a
                  key={a.name}
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="card-glow card-hover group flex flex-col rounded-2xl border border-border bg-card p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-110">
                      <Icon className="size-5" />
                    </div>
                    {a.badge && (
                      <span className="rounded-full border border-primary/40 bg-accent px-2.5 py-1 font-mono text-[10px] text-accent-foreground">
                        {a.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-4 font-mono text-xs text-primary">{a.category}</p>
                  <h3 className="mt-1 flex items-center gap-1.5 font-display text-lg font-bold">
                    {a.name}
                    <ArrowUpRight className="size-4 text-primary opacity-0 transition-opacity group-hover:opacity-100" />
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{a.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a.why}</p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight">
          Not sure what you <span className="gradient-text">need?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Tell me about your project and I'll recommend the right setup —
          theme, hosting, and everything in between.
        </p>
        <Link to="/" hash="contact" className="btn-primary mt-8 inline-flex px-7 py-3.5">
          Get in touch
        </Link>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-muted-foreground md:flex-row">
          <p className="font-display font-bold text-foreground">
            Naznin <span className="text-primary">Kamal</span>
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <Link to="/case-studies" className="transition-colors hover:text-foreground">
              Case studies
            </Link>
            <Link to="/" className="transition-colors hover:text-foreground">
              Home
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
