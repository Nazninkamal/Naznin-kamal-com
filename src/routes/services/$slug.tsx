import { createFileRoute, Link, notFound, redirect } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { defaultServiceContent, resolveServiceGroups, useServiceGroups, type EditableServiceGroup } from "@/components/services-offered";
import { pickContent, siteContentQuery } from "@/lib/site-content";
import { ClientInquiryForm } from "@/components/client-inquiry-form";
import { BrandLogo } from "@/components/brand-logo";

export const Route = createFileRoute("/services/$slug")({
  staticData: { sitemap: true },
  loader: async ({ params, context }) => {
    if (params.slug === "frontend-development") {
      throw redirect({ to: "/services/$slug", params: { slug: "design-ui-ux" }, replace: true });
    }
    const content = await context.queryClient.ensureQueryData(siteContentQuery);
    const groups = resolveServiceGroups(pickContent<EditableServiceGroup[]>(content, "services", defaultServiceContent));
    const service = groups.find((s) => s.slug === params.slug);
    if (!service) throw notFound();
    return { slug: service.slug, name: service.name, intro: service.intro, desc: service.desc };
  },
  head: ({ loaderData }) => {
    const s = loaderData;
    return {
      meta: [
        { title: `${s?.name ?? "Service"} — Services | Naznin Kamal` },
        { name: "description", content: s?.intro ?? "Services I offer." },
        { property: "og:title", content: `${s?.name ?? "Service"} by Naznin Kamal` },
        { property: "og:description", content: s?.desc ?? "Web development services." },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: ServicePage,
});

const steps = [
  ["Send a request", "Fill in the form below with what you need."],
  ["Free consultation", "I follow up with questions or arrange a short call to understand your goals."],
  ["Clear quote", "You get the scope, timeline, and price before any work starts."],
  ["Delivery & handover", "I complete the work, test it, and walk you through the changes."],
];

function ServicePage() {
  const { slug } = Route.useLoaderData();
  const serviceGroups = useServiceGroups();
  const service = serviceGroups.find((s) => s.slug === slug);
  if (!service) throw notFound();
  const idx = serviceGroups.indexOf(service);
  const next = serviceGroups[(idx + 1) % serviceGroups.length];
  if (!next) throw notFound();
  const Icon = service.icon;

  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <Link to="/" className="transition-opacity hover:opacity-80">
            <BrandLogo />
          </Link>
          <Button asChild variant="ghost"><Link to="/" hash="services"><ArrowLeft /> All services</Link></Button>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-6 pt-14 pb-12 md:pt-20">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-accent text-accent-foreground"><Icon className="size-7" /></div>
        <p className="mt-6 font-mono text-xs text-primary">// service</p>
        <h1 className="mt-2 font-display text-4xl font-bold md:text-6xl">{service.name}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{service.intro}</p>
        <a href="#request" className="btn-primary mt-8 inline-flex px-6 py-3 text-sm">Request this service <ArrowRight className="size-4" /></a>
      </section>

      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 md:grid-cols-[1.4fr_1fr]">
        <section>
          <h2 className="font-display text-2xl font-bold">What you get</h2>
          <ul className="mt-6 space-y-4">
            {service.deliverables.map((d) => (
              <li key={d} className="flex gap-3"><CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" /><span className="leading-relaxed text-muted-foreground">{d}</span></li>
            ))}
          </ul>
        </section>
        <aside className="space-y-8">
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-mono text-xs text-primary">TOOLS & SKILLS</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {service.items.map((t) => <li key={t} className="rounded-full border border-border bg-secondary px-3 py-1 font-mono text-xs text-secondary-foreground">{t}</li>)}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="font-mono text-xs text-primary">IDEAL FOR</h2>
            <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
              {service.idealFor.map((i) => <li key={i}>→ {i}</li>)}
            </ul>
          </div>
        </aside>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="font-display text-2xl font-bold">How it works</h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([t, d], i) => (
            <li key={t} className="rounded-2xl border border-border bg-card/60 p-5">
              <span className="font-mono text-xs text-primary">0{i + 1}</span>
              <h3 className="mt-2 font-display font-semibold">{t}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="request" className="scroll-mt-8 border-t border-border bg-card/30">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="font-display text-3xl font-bold">Request <span className="gradient-text">{service.name}</span></h2>
          <p className="mt-3 text-muted-foreground">The service is already selected — just add your details.</p>
          <ClientInquiryForm key={service.slug} defaultService={service.name} />
        </div>
      </section>

      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-10">
        <Button asChild variant="outline"><Link to="/" hash="services"><ArrowLeft /> Back to services</Link></Button>
        <Button asChild variant="link"><Link to="/services/$slug" params={{ slug: next.slug }}>Next: {next.name} <ArrowRight /></Link></Button>
      </footer>
    </main>
  );
}
