import { useEffect, useRef, useState } from "react";
import { CalendarClock } from "lucide-react";
import { ClientOnly } from "@tanstack/react-router";

const CALENDLY_URL = "https://calendly.com/najninkamalrimi";
const SCRIPT_SRC = "https://assets.calendly.com/assets/external/widget.js";

declare global {
  interface Window {
    Calendly?: { initInlineWidget: (opts: { url: string; parentElement: HTMLElement }) => void };
  }
}

function InlineCalendar({ autoOpen = false }: { autoOpen?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(autoOpen);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!active) return;
    let cancelled = false;

    function init() {
      if (cancelled || !ref.current || !window.Calendly) return;
      ref.current.innerHTML = "";
      window.Calendly.initInlineWidget({ url: CALENDLY_URL, parentElement: ref.current });
    }

    if (window.Calendly) {
      init();
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    if (existing) {
      existing.addEventListener("load", init);
      existing.addEventListener("error", () => setFailed(true));
      return () => {
        cancelled = true;
        existing.removeEventListener("load", init);
      };
    }

    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.onload = init;
    script.onerror = () => setFailed(true);
    document.body.appendChild(script);

    return () => {
      cancelled = true;
    };
  }, [active]);

  if (failed) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <p className="text-sm text-muted-foreground">The calendar couldn't load here.</p>
        <a href={CALENDLY_URL} target="_blank" rel="noreferrer" className="btn-primary mt-4 px-5 py-2.5 text-sm">
          Open my calendar
        </a>
      </div>
    );
  }

  if (!active) {
    return (
      <button
        type="button"
        onClick={() => setActive(true)}
        className="group flex w-full items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 text-left transition-colors hover:border-primary/50"
      >
        <span className="flex items-center gap-3">
          <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10">
            <CalendarClock className="size-5 text-primary" />
          </span>
          <span>
            <span className="block text-sm font-semibold">See available times</span>
            <span className="block text-xs text-muted-foreground">Free 30-minute discovery call — click to open the calendar</span>
          </span>
        </span>
        <span className="btn-primary shrink-0 px-4 py-2 text-sm">Open</span>
      </button>
    );
  }

  return (
    <div
      ref={ref}
      className="calendly-host relative w-full overflow-hidden rounded-2xl border border-border bg-card"
      style={{ height: 700 }}
    >
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center text-sm text-muted-foreground">
        Loading calendar…
      </div>
    </div>
  );
}

export function CalendlyBooking({ autoOpen = false }: { autoOpen?: boolean }) {
  return (
    <div className="text-left">
      <div className="mb-2 flex items-center justify-center gap-2 text-center">
        <CalendarClock className="size-5 text-primary" />
        <h3 className="font-display text-xl font-bold">
          Prefer to talk? <span className="gradient-text">Book a time</span>
        </h3>
      </div>
      <p className="mx-auto mb-6 max-w-md text-center text-sm text-muted-foreground">
        Pick a slot and we'll walk through your project together.
      </p>
      <ClientOnly fallback={<div className="h-20" />}>
        <InlineCalendar autoOpen={autoOpen} />
      </ClientOnly>
    </div>
  );
}
