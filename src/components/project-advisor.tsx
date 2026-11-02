import { useState } from "react";
import { CalendarCheck, Loader2, Send, Sparkles } from "lucide-react";
import { recommendService, type AdvisorResult } from "@/lib/project-advisor.functions";

const PLATFORMS = ["WordPress", "Shopify", "Wix", "Not sure"] as const;
const EXAMPLES = [
  "My WooCommerce checkout is very slow and customers drop off.",
  "I need a Shopify store redesign with custom Liquid sections.",
  "Leads from my Wix site should go into GoHighLevel automatically.",
];

export function ProjectAdvisor({
  onUseInquiry,
  onBook,
}: {
  onUseInquiry: (service: string, message: string) => void;
  onBook?: () => void;
}) {
  const ask = recommendService;
  const [platform, setPlatform] = useState<(typeof PLATFORMS)[number]>("WordPress");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<AdvisorResult | null>(null);

  async function analyze() {
    setError("");
    if (description.trim().length < 15) {
      setError("Please describe your project in a sentence or two.");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const r = await ask({ data: { platform, description: description.trim() } });
      if (r.error || !r.result) setError(r.error ?? "Something went wrong.");
      else setResult(r.result);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="mx-auto mb-12 max-w-3xl rounded-2xl border border-border bg-card/70 p-5 text-left backdrop-blur sm:p-7">
      <div className="flex items-center gap-2 text-primary">
        <Sparkles className="size-5" />
        <span className="font-mono text-xs uppercase tracking-widest">AI project advisor</span>
      </div>
      <h3 className="mt-2 font-display text-xl font-bold">Not sure what you need? Describe it.</h3>
      <p className="mt-1 text-sm text-muted-foreground">
        I'll suggest the best-fit service and whether to send an inquiry or book a call.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {PLATFORMS.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPlatform(p)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${
              platform === p
                ? "border-primary bg-primary/15 text-foreground"
                : "border-border text-muted-foreground hover:border-primary/50"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      <textarea
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        maxLength={1500}
        rows={4}
        placeholder="e.g. My WordPress site loads slowly and the contact form stopped sending emails."
        className="mt-4 w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/30"
      />
      <div className="mt-2 flex flex-wrap gap-2">
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            type="button"
            onClick={() => setDescription(ex)}
            className="rounded-lg bg-accent/60 px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
          >
            {ex}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={analyze}
        disabled={loading}
        className="mt-4 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
      >
        {loading ? <Loader2 className="size-4 animate-spin" /> : <Sparkles className="size-4" />}
        {loading ? "Analyzing…" : "Get my recommendation"}
      </button>
      {error && <p className="mt-3 text-sm text-destructive">{error}</p>}

      {result && (
        <div className="mt-6 rounded-xl border border-primary/40 bg-primary/5 p-5" aria-live="polite">
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Recommended</p>
          <p className="mt-1 font-display text-lg font-bold">{result.service}</p>
          {result.quickFix && (
            <p className="mt-1 text-sm text-primary">Quick fix option: {result.quickFix}</p>
          )}
          <p className="mt-3 text-sm">{result.why}</p>
          <dl className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Scope</dt>
              <dd>{result.scope}</dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Rough timeline</dt>
              <dd>{result.timeline}</dd>
            </div>
          </dl>
          <p className="mt-3 text-sm text-muted-foreground">{result.bookingReason}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onUseInquiry(result.service, `[${platform}] ${description.trim()}`);
                setTimeout(() => scrollTo("inquiry-form"), 50);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${
                result.booking === "inquiry" ? "bg-primary text-primary-foreground" : "border border-border"
              }`}
            >
              <Send className="size-4" /> Send this as an inquiry
            </button>
            <button
              type="button"
              onClick={() => {
                onBook?.();
                setTimeout(() => scrollTo("booking-calendar"), 50);
              }}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold ${
                result.booking === "call" ? "bg-primary text-primary-foreground" : "border border-border"
              }`}
            >
              <CalendarCheck className="size-4" /> Book a 30-min call
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
