import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Loader2, Lock } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable";

export const Route = createFileRoute("/auth")({
  staticData: { sitemap: false },
  validateSearch: (search: Record<string, unknown>) => ({
    redirect: typeof search["redirect"] === "string" && search["redirect"].startsWith("/") ? (search["redirect"] as string) : undefined,
  }),
  head: () => ({
    meta: [
      { title: "Sign in — Naznin Kamal Admin" },
      { name: "description", content: "Sign in to manage my portfolio content." },
      { property: "og:title", content: "Sign in — Naznin Kamal Admin" },
      { property: "og:description", content: "Admin sign-in for my portfolio." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AuthPage,
});

const inputClass =
  "w-full rounded-xl border border-border bg-background/60 px-4 py-3 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30";

function AuthPage() {
  const { redirect } = Route.useSearch();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) navigate({ to: redirect ?? "/admin" });
    });
  }, [navigate, redirect]);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    if (mode === "signin") {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setBusy(false);
      if (error) return setMsg(error.message);
      navigate({ to: redirect ?? "/admin" });
    } else {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth` },
      });
      setBusy(false);
      if (error) return setMsg(error.message);
      setMsg("Check your inbox to confirm your email, then sign in.");
      setMode("signin");
    }
  }

  async function google() {
    setMsg("");
    const result = await lovable.auth.signInWithOAuth("google", { redirect_uri: `${window.location.origin}/auth` });
    if (result.error) return setMsg(result.error.message ?? "Google sign-in failed.");
    if (!result.redirected) navigate({ to: redirect ?? "/admin" });
  }

  async function forgot() {
    if (!email) return setMsg("Type your email above first, then click Forgot password.");
    const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
    setMsg(error ? error.message : "Password reset link sent — check your inbox.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-8">
        <div className="flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <Lock className="size-5" />
        </div>
        <h1 className="mt-5 font-display text-2xl font-bold">{mode === "signin" ? "Admin sign in" : "Create admin account"}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Only the site owner can edit content.</p>
        <form onSubmit={submit} className="mt-6 space-y-3">
          <input className={inputClass} type="email" required placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input className={inputClass} type="password" required minLength={8} placeholder="Password (8+ characters)" value={password} onChange={(e) => setPassword(e.target.value)} />
          {msg && <p className="text-sm text-muted-foreground">{msg}</p>}
          <button disabled={busy} className="btn-primary w-full justify-center px-5 py-3 text-sm">
            {busy && <Loader2 className="size-4 animate-spin" />}
            {mode === "signin" ? "Sign in" : "Create account"}
          </button>
        </form>
        <button
          type="button"
          onClick={() => setMode(mode === "signin" ? "signup" : "signin")}
          className="mt-4 text-sm text-primary hover:underline"
        >
          {mode === "signin" ? "First time? Create your account" : "Already have an account? Sign in"}
        </button>
        {mode === "signin" && (
          <button type="button" onClick={forgot} className="mt-2 block text-sm text-muted-foreground hover:text-foreground">
            Forgot password?
          </button>
        )}
        <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground"><span className="h-px flex-1 bg-border" />or<span className="h-px flex-1 bg-border" /></div>
        <button type="button" onClick={google} className="w-full rounded-xl border border-border bg-background/60 px-5 py-3 text-sm font-medium hover:bg-secondary">
          Continue with Google
        </button>
        <Link to="/" className="mt-6 block text-xs text-muted-foreground hover:text-foreground">← Home</Link>
      </div>
    </main>
  );
}
