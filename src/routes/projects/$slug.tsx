import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects as defaultProjects, type Project } from "@/lib/projects";
import { pickContent, siteContentQuery, useContent } from "@/lib/site-content";
import { BrandLogo } from "@/components/brand-logo";
import { ProjectScreenshotGallery } from "@/components/project-screenshot-gallery";

export const Route = createFileRoute("/projects/$slug")({
  staticData: { sitemap: true },
  loader: async ({ params, context }) => {
    const content = await context.queryClient.ensureQueryData(siteContentQuery);
    const projects = pickContent<Project[]>(content, "case_studies", defaultProjects);
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.name ?? "Project"} — Case Study | Naznin Kamal` },
      { name: "description", content: loaderData?.summary ?? "Explore my project case studies." },
      { property: "og:title", content: `${loaderData?.name ?? "Project"} — Naznin Kamal Case Study` },
      { property: "og:description", content: loaderData?.summary ?? "A detailed project case study." },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProjectCaseStudy,
});

function ProjectCaseStudy() {
  const project = Route.useLoaderData();
  const projects = useContent<Project[]>("case_studies", defaultProjects);
  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];
  const results = (project.results ?? []).filter((r) => r?.value?.trim() && r?.label?.trim());
  const defaultProject = defaultProjects.find((item) => item.slug === project.slug);
  const rawScreenshots =
    (project.screenshots ?? []).filter((s) => s?.image?.trim()).length > 0
      ? project.screenshots
      : (defaultProject?.screenshots ?? []);
  const screenshots = (rawScreenshots ?? []).filter((s) =>
    s?.image?.trim() && !/^\/case-studies\/(growthnavigate|startupbooted|pedro-vaz-paulo-business-consultant)-mobile\.jpg$/.test(s.image),
  );
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3">
          <Link to="/" className="transition-opacity hover:opacity-80">
            <BrandLogo />
          </Link>
          <Button asChild variant="ghost"><Link to="/case-studies"><ArrowLeft /> All case studies</Link></Button>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-12 md:pt-20">
        <p className="font-mono text-xs text-primary">{project.category}</p>
        <h1 className="mt-5 font-display text-4xl font-bold md:text-6xl">{project.name}</h1>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">{project.summary}</p>
        <a href={`https://${project.domain.toLowerCase()}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block font-mono text-sm text-primary hover:underline">Visit {project.domain} ↗</a>
      </div>
      <div className="mx-auto max-w-6xl px-6">
        <dl className="grid gap-8 border-b border-border py-10 sm:grid-cols-3">
          <div><dt className="font-mono text-xs text-muted-foreground">PROJECT TYPE</dt><dd className="mt-3 text-sm">{project.type}</dd></div>
          <div><dt className="font-mono text-xs text-muted-foreground">SCOPE</dt><dd className="mt-3 text-sm leading-relaxed">{project.scope}</dd></div>
          <div><dt className="font-mono text-xs text-muted-foreground">TECHNOLOGY</dt><dd className="mt-3 flex flex-wrap gap-2">{project.stack.map((item) => <span key={item} className="rounded border border-border px-2 py-1 font-mono text-xs text-primary">{item}</span>)}</dd></div>
        </dl>
        {results.length > 0 && (
          <section aria-label="Results" className="border-b border-border py-10">
            <p className="font-mono text-xs text-primary">RESULTS</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {results.map((r, i) => (
                <div key={i} className="rounded-xl border border-border bg-card p-5">
                  <p className="font-display text-3xl font-bold text-primary">{r.value}</p>
                  <p className="mt-2 text-sm font-medium">{r.label}</p>
                  {r.note && <p className="mt-1 text-xs text-muted-foreground">{r.note}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
        {screenshots.length > 0 && <ProjectScreenshotGallery screenshots={screenshots} projectName={project.name} domain={project.domain} />}
        <div className="grid gap-10 py-16 md:grid-cols-[220px_1fr] md:gap-16">
          <aside><p className="font-mono text-xs text-primary">IN THIS CASE STUDY</p><nav aria-label="Case study sections" className="mt-5 flex flex-col gap-3 text-sm text-muted-foreground">{["The challenge", "The approach", "Implementation", "Validation", "Outcome & learnings"].map((title, i) => <a key={title} href={`#study-${i}`} className="hover:text-primary">{title}</a>)}</nav></aside>
          <div className="max-w-3xl space-y-14">
            <section id="study-0" className="scroll-mt-8"><StudyHeading number="01" title="The challenge" /><p className="mt-5 leading-relaxed text-muted-foreground">{project.challenge}</p></section>
            <section id="study-1" className="scroll-mt-8"><StudyHeading number="02" title="The approach" /><p className="mt-5 leading-relaxed text-muted-foreground">{project.approach}</p></section>
            <section id="study-2" className="scroll-mt-8"><StudyHeading number="03" title="Implementation" /><div className="mt-6 space-y-7">{project.implementation.map((step) => <div key={step.title} className="border-l border-border pl-5"><h3 className="font-display text-lg font-semibold">{step.title}</h3><p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p></div>)}</div></section>
            <section id="study-3" className="scroll-mt-8"><StudyHeading number="04" title="Validation" /><p className="mt-5 leading-relaxed text-muted-foreground">{project.validation}</p></section>
            <section id="study-4" className="scroll-mt-8"><StudyHeading number="05" title="Outcome & learnings" /><div className="mt-5 flex items-start gap-3"><CheckCircle2 className="mt-1 size-5 shrink-0 text-primary" /><p className="leading-relaxed text-muted-foreground">{project.takeaway}</p></div></section>
          </div>
        </div>
        <footer className="flex flex-wrap items-center justify-between gap-6 border-t border-border py-10">
          <Button asChild variant="outline"><Link to="/case-studies"><ArrowLeft /> Back to case studies</Link></Button>
          {nextProject && <Button asChild variant="link"><Link to="/projects/$slug" params={{ slug: nextProject.slug }}>Next: {nextProject.name} <ArrowRight /></Link></Button>}
        </footer>
      </div>
    </main>
  );
}

function StudyHeading({ number, title }: { number: string; title: string }) {
  return <div className="flex items-center gap-4"><span className="font-mono text-xs text-primary">{number}</span><h2 className="font-display text-2xl font-bold">{title}</h2></div>;
}