import { useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { realProjectGroups as defaultGroups, type RealProject } from "@/lib/real-projects";
import { useContent } from "@/lib/site-content";

const INITIAL_COUNT = 9;

export function RealProjects() {
  const [active, setActive] = useState("All");
  const [expanded, setExpanded] = useState(false);
  const realProjectGroups = useContent<{ category: string; projects: RealProject[] }[]>("live_projects", defaultGroups);

  const total = realProjectGroups.reduce((n, g) => n + g.projects.length, 0);
  const filtered = realProjectGroups.filter((g) => active === "All" || g.category === active);
  const filteredTotal = filtered.reduce((n, g) => n + g.projects.length, 0);
  const limit = expanded ? filteredTotal : Math.min(INITIAL_COUNT, filteredTotal);

  let seen = 0;
  const shown = filtered
    .map((g) => {
      const from = seen;
      seen += g.projects.length;
      return {
        category: g.category,
        total: g.projects.length,
        projects: g.projects.slice(0, Math.max(0, limit - from)),
      };
    })
    .filter((g) => g.projects.length > 0);

  const shownCount = shown.reduce((n, g) => n + g.projects.length, 0);
  const hidden = filteredTotal - shownCount;

  return (
    <section id="live-work" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-24">
      <p className="font-mono text-sm text-primary">// live websites</p>
      <h2 className="mt-2 font-display text-3xl font-bold md:text-4xl">Real projects <span className="text-muted-foreground">({total})</span></h2>
      <div role="group" aria-label="Filter real projects" className="mt-8 flex flex-wrap gap-1 border-b border-border pb-2">
        {["All", ...realProjectGroups.map((g) => g.category)].map((c) => (
          <Button key={c} variant={active === c ? "secondary" : "ghost"} aria-pressed={active === c} onClick={() => { setActive(c); setExpanded(false); }} className={active === c ? "text-primary" : "text-muted-foreground"}>{c}</Button>
        ))}
      </div>
      <div className="mt-10 space-y-12">
        {shown.map((g) => (
          <div key={g.category}>
            <h3 className="font-display text-xl font-bold">{g.category} <span className="font-mono text-xs text-muted-foreground">{g.projects.length === g.total ? g.total : `${g.projects.length} of ${g.total}`}</span></h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {g.projects.map((p) => (
                <a key={p.domain} href={`https://${p.domain.toLowerCase()}`} target="_blank" rel="noopener noreferrer" className="card-hover group flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-4 py-3">
                  <span className="min-w-0">
                    <span className="block truncate text-sm font-medium">{p.domain}</span>
                    <span className="font-mono text-xs text-primary">{p.platform}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      {hidden > 0 && (
        <div className="mt-10 flex flex-col items-center gap-3">
          <Button variant="outline" size="lg" onClick={() => setExpanded(true)} className="gap-2">
            See more projects
            <span className="font-mono text-xs text-muted-foreground">+{hidden}</span>
            <ChevronDown className="size-4" aria-hidden="true" />
          </Button>
          <p className="text-xs text-muted-foreground">Showing {shownCount} of {filteredTotal}</p>
        </div>
      )}
      {expanded && hidden === 0 && filteredTotal > INITIAL_COUNT && (
        <div className="mt-10 flex justify-center">
          <Button variant="ghost" onClick={() => setExpanded(false)} className="gap-2">
            Show fewer
            <ChevronUp className="size-4" aria-hidden="true" />
          </Button>
        </div>
      )}
    </section>
  );
}
