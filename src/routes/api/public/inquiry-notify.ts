import { createFileRoute } from "@tanstack/react-router";

const NOTIFY_EMAIL = "najninkamalrimi@gmail.com";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export const Route = createFileRoute("/api/public/inquiry-notify")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: Record<string, unknown>;
        try {
          body = await request.json();
        } catch {
          return Response.json({ error: "Invalid JSON" }, { status: 400 });
        }

        const name = String(body["name"] ?? "").trim();
        const email = String(body["email"] ?? "").trim();
        const service = String(body["service"] ?? "").trim();
        const message = String(body["message"] ?? "").trim();
        const company = String(body["company"] ?? "").trim();
        const wantsMeeting = body["wantsMeeting"] === true;
        const preferredTime = String(body["preferredTime"] ?? "").trim();

        if (
          !name ||
          name.length > 100 ||
          !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
          email.length > 255 ||
          !message ||
          message.length > 2000 ||
          company.length > 150
        ) {
          return Response.json({ error: "Invalid input" }, { status: 400 });
        }

        const apiKey = process.env["RESEND_API_KEY"];
        if (!apiKey) {
          console.error("RESEND_API_KEY is not configured");
          return Response.json({ sent: false, reason: "email_not_configured" });
        }

        const submittedAt = new Date().toLocaleString("en-GB", {
          timeZone: "Asia/Dhaka",
          dateStyle: "medium",
          timeStyle: "short",
        });

        const rows: [string, string][] = [
          ["Client name", name],
          ["Client email", email],
          ["Company", company || "—"],
          ["Service", service || "—"],
          ["Meeting requested", wantsMeeting ? (preferredTime ? `Yes — ${preferredTime}` : "Yes") : "No"],
          ["Submitted", `${submittedAt} (Dhaka time)`],
        ];

        const text = [
          "NEW PROJECT INQUIRY",
          "",
          ...rows.map(([label, value]) => `${label}: ${value}`),
          "",
          "Message:",
          message,
          "",
          `Reply directly to this email to answer ${name} at ${email}.`,
        ].join("\n");

        const safeEmail = escapeHtml(email);
        const html = `
          <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#111">
            <h2 style="margin:0 0 8px">New project inquiry</h2>
            <p style="margin:0 0 16px;font-size:15px">
              From <strong>${escapeHtml(name)}</strong> —
              <a href="mailto:${safeEmail}" style="color:#0a7d55">${safeEmail}</a>
            </p>
            ${rows
              .map(
                ([label, value]) => `
              <p style="margin:0 0 10px;font-size:14px;line-height:1.5">
                <strong>${escapeHtml(label)}:</strong> ${escapeHtml(value)}
              </p>`,
              )
              .join("")}
            <p style="margin:18px 0 6px;font-size:14px"><strong>Message:</strong></p>
            <div style="white-space:pre-wrap;font-size:14px;line-height:1.6;padding:12px;border:1px solid #e5e5e5;border-radius:8px;background:#fafafa">${escapeHtml(message)}</div>
            <p style="margin:20px 0 0">
              <a href="mailto:${safeEmail}?subject=${encodeURIComponent(`Re: your ${service || "project"} inquiry`)}"
                 style="display:inline-block;background:#0a7d55;color:#ffffff;text-decoration:none;padding:10px 18px;border-radius:8px;font-size:14px">
                Reply to ${escapeHtml(name)}
              </a>
            </p>
            <p style="color:#888;font-size:12px;margin-top:20px">Sent from the inquiry form on your portfolio. Hitting Reply also goes straight to the client.</p>
          </div>`;

        const from =
          process.env["RESEND_FROM_EMAIL"] ||
          "Naznin Kamal <inquiries@nazninkamal.com>";

        const res = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            from,
            to: [NOTIFY_EMAIL],
            reply_to: email,
            subject: `New inquiry from ${name} (${email}) — ${service || "Project"}`,
            html,
            text,
          }),
        });

        if (!res.ok) {
          const errorBody = await res.text();
          console.error(`Resend request failed [${res.status}]: ${errorBody}`);
          return Response.json(
            { error: `Email provider failed [${res.status}]` },
            { status: 502 },
          );
        }

        // Confirmation to the client (failure here doesn't fail the request)
        const safeName = escapeHtml(name);
        const confirmText = [
          `Hi ${name},`,
          "",
          `Thanks for reaching out about ${service || "your project"}. Your inquiry has been received.`,
          "",
          "What happens next:",
          "1. I'll review your message and reply within one business day (Dhaka time, UTC+6).",
          "2. If it's a fit, we'll set up a short discovery call.",
          "3. You'll get a written proposal with scope, timeline and price before any work begins.",
          "",
          "Your message:",
          message,
          "",
          "You can reply to this email to add details.",
          "",
          "— Naznin Kamal",
          "https://www.nazninkamal.com",
        ].join("\n");
        const confirmHtml = `
          <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;color:#111">
            <h2 style="margin:0 0 12px">Thanks, ${safeName} — I've got your inquiry</h2>
            <p style="font-size:15px;line-height:1.6">Your request about <strong>${escapeHtml(service || "your project")}</strong> has been received.</p>
            <p style="font-size:15px;margin:18px 0 6px"><strong>What happens next</strong></p>
            <ol style="font-size:14px;line-height:1.7;padding-left:20px;margin:0">
              <li>I'll review your message and reply within one business day (Dhaka time, UTC+6).</li>
              <li>If it's a fit, we'll set up a short discovery call.</li>
              <li>You'll get a written proposal with scope, timeline and price before any work begins.</li>
            </ol>
            <p style="font-size:14px;margin:18px 0 6px"><strong>Your message</strong></p>
            <div style="white-space:pre-wrap;font-size:14px;line-height:1.6;padding:12px;border:1px solid #e5e5e5;border-radius:8px;background:#fafafa">${escapeHtml(message)}</div>
            <p style="font-size:14px;margin-top:18px">Want to add details? Just reply to this email.</p>
            <p style="font-size:14px;margin-top:18px">— Naznin Kamal<br/><a href="https://www.nazninkamal.com" style="color:#0a7d55">nazninkamal.com</a></p>
          </div>`;

        const confirmRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiKey}`,
          },
          body: JSON.stringify({
            from,
            to: [email],
            reply_to: NOTIFY_EMAIL,
            subject: "We received your inquiry — Naznin Kamal",
            html: confirmHtml,
            text: confirmText,
          }),
        });
        if (!confirmRes.ok) {
          console.error(
            `Client confirmation failed [${confirmRes.status}]: ${await confirmRes.text()}`,
          );
        }

        return Response.json({ sent: true, confirmed: confirmRes.ok });
      },
    },
  },
});
