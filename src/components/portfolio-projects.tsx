import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { projects as defaultProjects, type Project } from "@/lib/projects";
import { useContent } from "@/lib/site-content";

export function PortfolioProjects() {
  const [category, setCategory] = useState("All");
  const projects = useContent<Project[]>("case_studies", defaultProjects);
  const projectCategories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const visibleProjects = projects.filter((project) => category === "All" || project.category === category);

  return (
    <section id="projects" className="scroll-mt-20 border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="font-mono text-sm text-primary">// project stories</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-6">
          <div>
            <h2 className="font-display text-3xl font-bold md:text-4xl">Selected builds</h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">Live websites and platforms, with a closer look at each one.</p>
          </div>
          <div role="group" aria-label="Filter projects by platform" className="flex flex-wrap gap-1 border-b border-border pb-2">
            {projectCategories.map((item) => (
              <Button key={item} variant={category === item ? "secondary" : "ghost"} aria-pressed={category === item} onClick={() => setCategory(item)} className={category === item ? "text-primary" : "text-muted-foreground"}>{item}</Button>
            ))}
          </div>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <article key={project.slug} className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-colors hover:border-primary/40">
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 font-mono text-xs"><span className="text-primary">{project.category}</span><span className="text-muted-foreground">Case / {String(index + 1).padStart(2, "0")}</span></div>
                <h3 className="mt-4 font-display text-2xl font-bold">{project.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{project.type}</p>
                <p className="mt-1 font-mono text-xs text-primary/80">{project.domain}</p>
                <p className="mt-4 min-h-20 text-sm leading-relaxed text-muted-foreground">{project.summary}</p>
                <Button asChild variant="link" className="mt-auto h-auto justify-start p-0 pt-4"><Link to="/projects/$slug" params={{ slug: project.slug }}>Read case study <ArrowUpRight /></Link></Button>
              </div>
            </article>
          ))}
        </div>
        <p className="sr-only" role="status">{visibleProjects.length} projects shown</p>
      </div>
    </section>
  );
}
