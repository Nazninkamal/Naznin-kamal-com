import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { defaultArticle } from "@/lib/homepage-content";
import { useContent } from "@/lib/site-content";

export function BusinessGrowthArticle() {
  const a = { ...defaultArticle, ...useContent("article", defaultArticle) };
  return (
    <section id="insights" aria-labelledby="growth-article-title" className="scroll-mt-20 border-b border-border bg-card/30">
      <article className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-2 text-primary"><Sparkles className="size-4" aria-hidden="true" /> {a.category}</span>
          <span>{a.readTime}</span>
        </div>
        <h2 id="growth-article-title" className="mt-6 max-w-4xl font-display text-3xl font-bold leading-tight md:text-4xl">
          {a.title}
        </h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
          {a.intro}
        </p>
        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_280px] lg:gap-16">
          <div className="max-w-3xl space-y-9">
            {a.sections.map((sec, idx) => (
              <div key={idx}>
                <h3 className="font-display text-xl font-semibold">{sec.heading}</h3>
                <p className="mt-3 leading-relaxed text-muted-foreground">{sec.body}</p>
              </div>
            ))}
          </div>
          <aside className="border-l-2 border-primary pl-6">
            <p className="font-mono text-xs text-primary">THE TAKEAWAY</p>
            <p className="mt-4 font-display text-xl font-semibold leading-relaxed">
              {a.takeawayHeadline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              {a.takeawayText}
            </p>
            <Button asChild className="mt-6 h-auto min-h-10 whitespace-normal py-3">
              <a href="#contact">{a.buttonText} <ArrowRight aria-hidden="true" /></a>
            </Button>
          </aside>
        </div>
      </article>
    </section>
  );
}