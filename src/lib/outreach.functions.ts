import { createServerFn } from "@tanstack/react-start";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

function esc(v: string) {
  return v.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function fill(template: string, c: { name: string; company: string | null }) {
  const first = c.name.split(" ")[0] ?? c.name;
  return template
    .replace(/\{name\}/g, c.name)
    .replace(/\{first_name\}/g, first)
    .replace(/\{company\}/g, c.company || "your business");
}

export const sendOutreach = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: { contactIds: string[]; subject: string; body: string }) => {
    if (!Array.isArray(input.contactIds) || input.contactIds.length === 0 || input.contactIds.length > 100)
      throw new Error("Pick between 1 and 100 contacts.");
    if (!input.subject?.trim() || input.subject.length > 200) throw new Error("Subject is required (max 200 chars).");
    if (!input.body?.trim() || input.body.length > 10000) throw new Error("Message is required (max 10,000 chars).");
    return input;
  })
  .handler(async ({ data, context }) => {
    const { supabase, userId } = context;
    const { data: isAdmin } = await supabase.rpc("has_role", { _user_id: userId, _role: "admin" });
    if (!isAdmin) throw new Error("Forbidden");

    const apiKey = process.env["RESEND_API_KEY"];
    if (!apiKey) throw new Error("Email sending is not configured.");
    const from = process.env["RESEND_FROM_EMAIL"] || "Naznin Kamal <inquiries@nazninkamal.com>";
    const site = process.env["SITE_URL"] || "https://www.nazninkamal.com";

    const { data: contacts, error } = await supabase
      .from("outreach_contacts")
      .select("id, name, email, company, unsubscribed, unsubscribe_token")
      .in("id", data.contactIds);
    if (error) throw new Error(error.message);

    let sent = 0;
    let skipped = 0;
    let failed = 0;
    for (const c of contacts ?? []) {
      if (c.unsubscribed) {
        skipped++;
        continue;
      }
      const subject = fill(data.subject, c);
      const body = fill(data.body, c);
      const unsub = `${site}/api/public/unsubscribe?token=${c.unsubscribe_token}`;
      const html = `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#111;font-size:15px;line-height:1.6">
        <div style="white-space:pre-wrap">${esc(body)}</div>
        <p style="color:#888;font-size:12px;margin-top:28px">Don't want these emails? <a href="${unsub}" style="color:#888">Unsubscribe</a>.</p>
      </div>`;
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
        body: JSON.stringify({
          from,
          to: [c.email],
          reply_to: "najninkamalrimi@gmail.com",
          subject,
          html,
          text: `${body}\n\nUnsubscribe: ${unsub}`,
          headers: { "List-Unsubscribe": `<${unsub}>` },
        }),
      });
      const ok = res.ok;
      const errText = ok ? null : `[${res.status}] ${(await res.text()).slice(0, 300)}`;
      if (ok) sent++;
      else failed++;
      await supabase.from("outreach_sends").insert({ contact_id: c.id, subject, status: ok ? "sent" : "failed", error: errText });
      if (ok) await supabase.from("outreach_contacts").update({ last_emailed_at: new Date().toISOString() }).eq("id", c.id);
    }
    return { sent, skipped, failed };
  });
