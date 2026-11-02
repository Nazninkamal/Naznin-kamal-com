import { ChevronDown } from "lucide-react";

export type FaqItem = { question: string; answer: string };

/**
 * Reusable FAQ accordion. Use anywhere on the site:
 * <FaqAccordion items={[{ question, answer }]} />
 * Pass `heading` to render the section header, or omit it to embed the list inside another section.
 */
export function FaqAccordion({
  items,
  heading,
  intro,
  id = "faq",
}: {
  items: FaqItem[];
  heading?: string;
  intro?: string;
  id?: string;
}) {
  if (items.length === 0) return null;
  const list = (
    <div className="divide-y divide-border rounded-2xl border border-border bg-card">
      {items.map((item) => (
        <details key={item.question} className="group px-6 py-5 first:rounded-t-2xl last:rounded-b-2xl open:bg-secondary/40">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-foreground marker:hidden [&::-webkit-details-marker]:hidden">
            <span>{item.question}</span>
            <ChevronDown aria-hidden="true" className="size-4 shrink-0 text-primary transition-transform duration-200 group-open:rotate-180" />
          </summary>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
        </details>
      ))}
    </div>
  );

  if (!heading) return list;

  return (
    <section aria-labelledby={`${id}-heading`} className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
        <div>
          <h2 id={`${id}-heading`} className="font-display text-3xl font-bold">{heading}</h2>
          {intro && <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{intro}</p>}
        </div>
        {list}
      </div>
    </section>
  );
}
