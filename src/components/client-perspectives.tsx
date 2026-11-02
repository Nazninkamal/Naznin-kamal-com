import { Quote } from "lucide-react";
import { defaultClientQuotes, defaultWorkingTerms } from "@/lib/homepage-content";
import { useContent } from "@/lib/site-content";
import { FaqAccordion } from "@/components/faq-accordion";

export function ClientPerspectives() {
  const content = useContent("client_quotes", defaultClientQuotes);
  if (content.quotes.length === 0) return null;
  return (
    <section aria-labelledby="client-perspectives-heading" className="border-y border-border bg-card/30">
      <div className="mx-auto max-w-6xl px-6 py-20">
        <h2 id="client-perspectives-heading" className="font-display text-3xl font-bold">{content.heading}</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {content.quotes.map((item) => (
            <article key={item.name} className="flex flex-col rounded-lg border border-border bg-card p-6">
              <Quote aria-hidden="true" className="size-6 text-primary" />
              {item.approved ? (
                <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-foreground">“{item.quote}”</blockquote>
              ) : (
                <div className="mt-4 flex-1">
                  <p className="text-xs font-semibold text-primary">Draft — not an approved client endorsement</p>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.quote}</p>
                </div>
              )}
              <div className="mt-6 border-t border-border pt-4">
                <p className="font-semibold">{item.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WorkingTerms() {
  const content = useContent("working_terms", defaultWorkingTerms);
  return (
    <FaqAccordion
      id="working-terms"
      heading={content.heading}
      intro="Clear answers before we start — how projects run, how we communicate, and what you can expect at every step."
      items={content.items}
    />
  );
}