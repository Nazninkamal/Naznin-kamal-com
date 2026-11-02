import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const SERVICES = [
  "WordPress & Shopify Website Development",
  "AI Automation",
  "Analytics & Tracking",
  "Backend & Integrations",
  "Performance & Security",
  "Support & Workflow",
  "WordPress Website",
  "Elementor Design",
  "Gutenberg Blocks",
  "Shopify Store",
  "Wix Website",
  "Business Portfolio",
] as const;

const Input = z.object({
  platform: z.enum(["WordPress", "Shopify", "Wix", "Not sure"]),
  description: z.string().trim().min(15).max(1500),
});

export type AdvisorResult = {
  service: string;
  quickFix: string | null;
  why: string;
  scope: string;
  timeline: string;
  booking: "inquiry" | "call";
  bookingReason: string;
};

const SYSTEM = `You advise prospective clients of Naznin Kamal, a WordPress, Shopify and Wix developer (4+ years; Elementor, Gutenberg, WooCommerce, Shopify Liquid, GoHighLevel, Make.com automation, analytics, speed and security). Write in first person as Naznin ("I").
Pick exactly one best-fit service from this list: ${SERVICES.join(", ")}.
Fixed-price quick fixes (only if clearly matching, else null): "Email Automation Error Fix (from $79, 24–48h)", "WordPress Auditing & Debugging (from $97, 2–3 days)", "WooCommerce Product Description & Upload (from $59)".
booking: "call" when the project is large, vague or multi-part and a 30-minute discovery call is best; "inquiry" when it is clear enough to quote by email.
Keep why to 2-3 short sentences, scope to one sentence, timeline as a rough range. Never promise exact prices beyond the quick fixes above.`;

const schema = {
  type: "object",
  additionalProperties: false,
  required: ["service", "quickFix", "why", "scope", "timeline", "booking", "bookingReason"],
  properties: {
    service: { type: "string", enum: [...SERVICES] },
    quickFix: { type: ["string", "null"] },
    why: { type: "string" },
    scope: { type: "string" },
    timeline: { type: "string" },
    booking: { type: "string", enum: ["inquiry", "call"] },
    bookingReason: { type: "string" },
  },
};

export const recommendService = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }): Promise<{ result: AdvisorResult | null; error: string | null }> => {
    const key = process.env["OPENAI_API_KEY"];
    if (!key) return { result: null, error: "The advisor isn't available right now." };
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: SYSTEM },
            { role: "user", content: `Platform: ${data.platform}\nProject: ${data.description}` },
          ],
          response_format: { type: "json_schema", json_schema: { name: "recommendation", strict: true, schema } },
        }),
      });
      if (!res.ok) {
        const body = await res.text();
        console.error("OpenAI error", res.status, body);
        if (body.includes("insufficient_quota") || body.includes("no credits"))
          return { result: null, error: "The advisor is offline right now — please send an inquiry or book a call below." };
        const msg = res.status === 429 ? "The advisor is busy — please try again in a minute." : "The advisor couldn't answer right now.";
        return { result: null, error: msg };
      }
      const json = (await res.json()) as { choices?: { message?: { content?: string } }[] };
      const content = json.choices?.[0]?.message?.content;
      if (!content) return { result: null, error: "The advisor couldn't answer right now." };
      return { result: JSON.parse(content) as AdvisorResult, error: null };
    } catch (e) {
      console.error("Advisor failure", e);
      return { result: null, error: "The advisor couldn't answer right now." };
    }
  });
