import { createFileRoute } from "@tanstack/react-router";

const page = (msg: string) =>
  new Response(
    `<!doctype html><meta name="viewport" content="width=device-width"><title>Unsubscribe</title><body style="font-family:Arial,sans-serif;max-width:480px;margin:80px auto;padding:0 20px;text-align:center"><h2>${msg}</h2><p><a href="/">Back to the site</a></p></body>`,
    { headers: { "content-type": "text/html; charset=utf-8" } },
  );

export const Route = createFileRoute("/api/public/unsubscribe")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ request }) => {
        const token = new URL(request.url).searchParams.get("token") ?? "";
        if (!/^[0-9a-f-]{36}$/i.test(token)) return page("This unsubscribe link isn't valid.");
        const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
        const { data } = await supabaseAdmin
          .from("outreach_contacts")
          .update({ unsubscribed: true })
          .eq("unsubscribe_token", token)
          .select("id");
        return page(data?.length ? "You've been unsubscribed. You won't get more emails." : "This unsubscribe link isn't valid.");
      },
    },
  },
});
