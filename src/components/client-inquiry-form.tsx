import { trackEvent } from "@/lib/analytics";
import { useState, type FormEvent } from "react";
import { CalendarCheck, CheckCircle2, Loader2, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useServiceGroupNames } from "@/components/services-offered";

const PLATFORM_SERVICES = [
  "WordPress Website",
  "Elementor Customization",
  "Gutenberg Customization",
  "Shopify Store",
  "Wix Website",
  "Business Portfolio",
];

const inputClass =
  "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/30";

export function ClientInquiryForm({
  defaultService,
  defaultMessage,
}: { defaultService?: string | undefined; defaultMessage?: string | undefined } = {}) {
  const SERVICES = [...PLATFORM_SERVICES, ...useServiceGroupNames(), "Something Else"];
  const [form, setForm] = useState({
    name: "",
    company: "",
    email: "",
    service: defaultService && SERVICES.includes(defaultService) ? defaultService : "WordPress Website",
    message: defaultMessage?.slice(0, 2000) ?? "",
    wantsMeeting: false,
    preferredTime: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (key: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg("");

    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || name.length > 100) return setErrorMsg("Please enter your name (max 100 characters).");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255)
      return setErrorMsg("Please enter a valid email address.");
    if (!message || message.length > 2000)
      return setErrorMsg("Please tell me a little about your project (max 2000 characters).");
    if (form.company.length > 150) return setErrorMsg("Company name is too long.");

    setStatus("sending");
    const { error } = await supabase.from("client_inquiries").insert({
      name,
      company: form.company.trim() || null,
      email,
      service: form.service,
      message,
      wants_meeting: form.wantsMeeting,
      preferred_time: form.wantsMeeting ? form.preferredTime.trim() || null : null,
    });

    if (error) {
      setStatus("error");
      setErrorMsg("Something went wrong sending your request. Please try again or email me directly.");
      return;
    }

    // Notify by email too; a failure here shouldn't undo a saved inquiry.
    try {
      await fetch("/api/public/inquiry-notify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company: form.company.trim(),
          email,
          service: form.service,
          message,
          wantsMeeting: form.wantsMeeting,
          preferredTime: form.wantsMeeting ? form.preferredTime.trim() : "",
        }),
      });
    } catch {
      // Email notification is best-effort; the inquiry is already stored.
    }

    // Only the chosen service category is sent — no personal details.
    trackEvent("generate_lead", { form: "client_inquiry", service: form.service, wants_meeting: form.wantsMeeting });
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="card-glow mx-auto mt-6 max-w-xl rounded-2xl border border-primary/30 bg-card/60 p-10 text-center backdrop-blur">
        <CheckCircle2 className="mx-auto size-12 text-primary" />
        <h3 className="mt-4 font-display text-2xl font-bold">Request received!</h3>
        <p className="mt-2 text-muted-foreground">
          Thanks, {form.name.split(" ")[0]} — I've got your inquiry and will reply to{" "}
          <span className="text-foreground">{form.email}</span> soon.
          {form.wantsMeeting && " I'll follow up to schedule our meeting."}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="card-glow mx-auto mt-6 w-full max-w-xl rounded-2xl border border-border bg-card/60 p-6 text-left backdrop-blur sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="inq-name" className="mb-1.5 block text-sm font-medium">
            Your name <span className="text-primary">*</span>
          </label>
          <input
            id="inq-name"
            className={inputClass}
            placeholder="Jane Doe"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            maxLength={100}
            required
          />
        </div>
        <div>
          <label htmlFor="inq-company" className="mb-1.5 block text-sm font-medium">
            Company name
          </label>
          <input
            id="inq-company"
            className={inputClass}
            placeholder="Acme Inc."
            value={form.company}
            onChange={(e) => set("company", e.target.value)}
            maxLength={150}
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="inq-email" className="mb-1.5 block text-sm font-medium">
          Email <span className="text-primary">*</span>
        </label>
        <input
          id="inq-email"
          type="email"
          className={inputClass}
          placeholder="jane@company.com"
          value={form.email}
          onChange={(e) => set("email", e.target.value)}
          maxLength={255}
          required
        />
      </div>

      <div className="mt-4">
        <label htmlFor="inq-service" className="mb-1.5 block text-sm font-medium">
          Service you need <span className="text-primary">*</span>
        </label>
        <select
          id="inq-service"
          className={inputClass}
          value={form.service}
          onChange={(e) => set("service", e.target.value)}
        >
          {SERVICES.map((s) => (
            <option key={s} value={s} className="bg-card">
              {s}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <label htmlFor="inq-message" className="mb-1.5 block text-sm font-medium">
          About your project <span className="text-primary">*</span>
        </label>
        <textarea
          id="inq-message"
          className={`${inputClass} min-h-28 resize-y`}
          placeholder="Tell me what you want to build, your timeline, and your budget range…"
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          maxLength={2000}
          required
        />
      </div>

      <label className="mt-5 flex cursor-pointer items-center gap-3 rounded-xl border border-border bg-background/40 px-4 py-3 text-sm transition hover:border-primary/50">
        <input
          type="checkbox"
          className="size-4 accent-primary"
          checked={form.wantsMeeting}
          onChange={(e) => set("wantsMeeting", e.target.checked)}
        />
        <CalendarCheck className="size-4 text-primary" />
        Request a meeting to discuss the project
      </label>

      {form.wantsMeeting && (
        <div className="mt-4">
          <label htmlFor="inq-time" className="mb-1.5 block text-sm font-medium">
            Preferred time (optional)
          </label>
          <input
            id="inq-time"
            className={inputClass}
            placeholder="e.g. Weekday evenings, Dhaka time"
            value={form.preferredTime}
            onChange={(e) => set("preferredTime", e.target.value)}
            maxLength={120}
          />
        </div>
      )}

      {errorMsg && <p className="mt-4 text-sm text-destructive">{errorMsg}</p>}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary mt-6 w-full justify-center px-6 py-3.5 disabled:opacity-60"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="size-5 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="size-5" /> Send project inquiry
          </>
        )}
      </button>
    </form>
  );
}
