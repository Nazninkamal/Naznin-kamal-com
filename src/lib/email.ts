// Server-only email sender. Resend is linked as a connector, so every send
// goes through the Lovable connector gateway — never api.resend.com directly.

const GATEWAY_EMAILS_URL =
  "https://connector-gateway.lovable.dev/resend/emails";

export type EmailPayload = {
  from: string;
  to: string[];
  subject: string;
  html: string;
  text?: string;
  reply_to?: string;
  headers?: Record<string, string>;
};

export function emailFromAddress() {
  return (
    process.env["RESEND_FROM_EMAIL"] ||
    "Naznin Kamal <inquiries@nazninkamal.com>"
  );
}

export function isEmailConfigured() {
  return Boolean(process.env["LOVABLE_API_KEY"] && process.env["RESEND_API_KEY"]);
}

export async function sendEmail(payload: EmailPayload) {
  const lovableKey = process.env["LOVABLE_API_KEY"];
  const resendKey = process.env["RESEND_API_KEY"];

  if (!lovableKey || !resendKey) {
    throw new Error("Email sending is not configured.");
  }

  const res = await fetch(GATEWAY_EMAILS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${lovableKey}`,
      "X-Connection-Api-Key": resendKey,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`Resend gateway request failed [${res.status}]: ${body}`);
    throw new Error(
      `Email provider failed [${res.status}]: ${body.slice(0, 300)}`,
    );
  }

  return res.json().catch(() => ({}));
}
