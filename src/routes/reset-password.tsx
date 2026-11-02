import { useState, type FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { KeyRound, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/reset-password")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Reset password — Naznin Kamal Admin" },
      { name: "robots", content: "noindex" },
      { name: "description", content: "Choose a new password for the admin panel." },
      { property: "og:title", content: "Reset password — Naznin Kamal Admin" },
      { property: "og:description", content: "Choose a new admin password." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: ResetPage,
});

function ResetPage() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) return setMsg(error.message);
    navigate({ to: "/admin" });
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <form onSubmit={submit} className="w-full max-w-sm rounded-2xl border border-border bg-card p-8">
        <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground"><KeyRound className="size-5" /></div>
        <h1 className="mt-5 font-display text-2xl font-bold">Set a new password</h1>
        <input
          className="mt-6 w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm outline-none focus:border-primary"
          type="password" required minLength={8} placeholder="New password (8+ characters)"
          value={password} onChange={(e) => setPassword(e.target.value)}
        />
        {msg && <p className="mt-3 text-sm text-muted-foreground">{msg}</p>}
        <button disabled={busy} className="btn-primary mt-4 w-full justify-center px-5 py-3 text-sm">
          {busy && <Loader2 className="size-4 animate-spin" />} Save password
        </button>
      </form>
    </main>
  );
}
