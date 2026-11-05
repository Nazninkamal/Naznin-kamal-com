import { Button } from "@/components/ui/button";
import { ShopCatalog } from "@/components/shop-catalog";
import { defaultPageTitles } from "@/lib/homepage-content";
import { pageMeta } from "@/lib/site-content";
import { BrandLogo } from "@/components/brand-logo";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Globe,
  Mail,
  Package,
  Server,
  Stethoscope,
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

      <section className="grid-bg relative overflow-hidden border-b border-border/60">
        <div className="relative mx-auto max-w-6xl px-6 py-10 md:py-12">
          <p className="shop-eyebrow">THE NAZNIN KAMAL SHOP</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl">
            Themes, plugins &amp;
            <br />
            <span className="gradient-text">Shopify sections.</span>
          </h1>
          <p className="mt-6 max-w-xl leading-relaxed text-muted-foreground">
            WordPress themes, useful plugins, and Shopify sections. Find a starting point for your
            website — or get help with the one you already have.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-auto">
            <a
              href="#products"
              className="btn-primary inline-flex items-center gap-2 px-6 py-3 text-sm"
            >
              Explore Products <ArrowUpRight className="size-4" />
            </a>
            </Button>
            <Button asChild variant="outline" className="h-auto">
            <a href="#services" className="shop-secondary">
              Browse Services
            </a>
            </Button>
          </div>
        </div>
      </section>
      <ShopCatalog products={shopProducts} />
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="shop-assistance">
          <div>
            <p className="shop-eyebrow">MAKE IT YOURS</p>
            <h2 className="mt-3 font-display text-2xl font-bold">Need help setting things up?</h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
              Tell me which product you’re considering and what you want to build. We can discuss
              installation, styling, or a custom feature.
            </p>
          </div>
          <Button asChild variant="outline" className="h-auto whitespace-normal">
          <Link to="/" hash="contact" className="shop-secondary shrink-0">
            Discuss your project <ArrowUpRight size={16} />
          </Link>
          </Button>
        </div>
      </section>
      {/* Fix & audit services */}
      <section id="services" className="scroll-mt-8 border-t border-border">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex items-center gap-3">
            <Wrench className="size-5 text-primary" />
            <h2 className="font-display text-2xl font-bold tracking-tight md:text-3xl">
              Fix &amp; audit services
            </h2>
          </div>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">
            Already live and already broken? I repair email automations that stopped firing, run a
            full check-up on WordPress sites, and write product descriptions and upload WooCommerce
            listings — then tell you exactly what was wrong or what I did.
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {fixServices.map((s) => {
              const Icon = fixIcon[s.category];
              return (
                <article
                  key={s.slug}
                  className="card-glow card-hover flex flex-col rounded-lg border border-border bg-card p-6"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-12 items-center justify-center rounded-lg bg-accent text-accent-foreground">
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
                    <Button asChild className="h-auto whitespace-normal">
                    <a
                      href={s.paymentUrl ?? requestMailto(s.name, s.price)}
                      {...(s.paymentUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="btn-primary px-5 py-2.5 text-sm"
                    >
                      {s.cta}
                    </a>
                    </Button>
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
            Explore the official domain and hosting provider websites. If a link is later replaced
            with an affiliate link, I may earn a commission from qualifying purchases.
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
                  className="card-glow card-hover group flex flex-col rounded-lg border border-border bg-card p-6"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex size-11 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-transform duration-300 group-hover:scale-110">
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

      <section className="mx-auto max-w-3xl px-6 py-16">
        <p className="shop-eyebrow">BEFORE YOU BUY</p>
        <h2 className="mt-3 font-display text-3xl font-bold">A few things to know.</h2>
        <div className="mt-8 divide-y divide-border border-y border-border">
          {[
            [
              "How do I buy a product?",
              "Open View details and use Buy now to visit that product’s checkout. If checkout isn’t available, use Ask to purchase to send an email.",
            ],
            [
              "Can I try a theme before buying?",
              "Where a live demo is available, use Live demo to explore it in a new tab. Products without a demo are clearly marked.",
            ],
            [
              "How will I receive my files?",
              "Delivery depends on the product and checkout setup. Check the product details and checkout information, or contact me before paying. Instant delivery is not guaranteed unless explicitly stated.",
            ],
            [
              "Are support, updates, and a license included?",
              "These terms vary by product. Review the product details and ask about anything that is not listed before buying.",
            ],
            [
              "Can you install or customize a theme?",
              "Contact me with the product name and your requirements. I’ll confirm the scope and price before any work starts.",
            ],
          ].map(([question, answer]) => (
            <details key={question} className="py-5">
              <summary className="cursor-pointer pr-3 text-sm font-semibold marker:text-primary">
                {question}
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </section>
      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="font-display text-3xl font-bold tracking-tight">
          Not sure what you <span className="gradient-text">need?</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
          Tell me about your project and I'll recommend the right setup — theme, hosting, and
          everything in between.
        </p>
        <Button asChild className="mt-8 h-auto">
        <Link to="/" hash="contact" className="btn-primary mt-8 inline-flex px-7 py-3.5">
          Get in touch
        </Link>
        </Button>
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
