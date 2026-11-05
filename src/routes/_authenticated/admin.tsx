import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Download, FolderKanban, Inbox, LayoutDashboard, Loader2, LogOut, Mail, RotateCcw, Save, Search, ShoppingBag, Trash2 } from "lucide-react";
import { OutreachPanel } from "@/components/admin/outreach-panel";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { siteContentQuery } from "@/lib/site-content";
import { JsonEditor, type Json } from "@/components/admin/json-editor";
import { projects } from "@/lib/projects";
import { realProjectGroups } from "@/lib/real-projects";
import { affiliatePicks, fixServices, shopProducts, withShopProductFields } from "@/lib/shop";
import { defaultServiceContent } from "@/components/services-offered";
import {
  defaultAbout,
  defaultClientQuotes,
  defaultWorkingTerms,
  defaultArticle,
  defaultExperience,
  defaultHero,
  defaultMarquee,
  defaultPageTitles,
  defaultSiteSettings,
  defaultCapabilities,
  defaultSkills,
  defaultStats,
} from "@/lib/homepage-content";

export const Route = createFileRoute("/_authenticated/admin")({
  staticData: { sitemap: false },
  head: () => ({
    meta: [
      { title: "Content editor — Naznin Kamal" },
      { name: "description", content: "Edit every section of my portfolio." },
      { property: "og:title", content: "Content editor — Naznin Kamal" },
      { property: "og:description", content: "Private content editor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: AdminPage,
});

const SECTIONS: { key: string; label: string; group: string; fallback: unknown }[] = [
  { key: "site_settings", label: "Site icon", group: "Site", fallback: defaultSiteSettings },
  { key: "page_titles", label: "Page titles", group: "Site", fallback: defaultPageTitles },
  { key: "hero", label: "Headline", group: "Homepage", fallback: defaultHero },
  { key: "article", label: "AI article", group: "Homepage", fallback: defaultArticle },
  { key: "about", label: "About", group: "Homepage", fallback: defaultAbout },
  { key: "client_quotes", label: "Client quotes", group: "Homepage", fallback: defaultClientQuotes },
  { key: "working_terms", label: "Working terms", group: "Homepage", fallback: defaultWorkingTerms },
  { key: "stats", label: "Stats", group: "Homepage", fallback: defaultStats },
  { key: "marquee", label: "Scrolling tools strip", group: "Homepage", fallback: defaultMarquee },
  { key: "skills", label: "Core platforms (WordPress & Shopify)", group: "Homepage", fallback: defaultSkills },
  { key: "capabilities", label: "Additional capabilities", group: "Homepage", fallback: defaultCapabilities },
  { key: "experience", label: "Job experience", group: "Homepage", fallback: defaultExperience },
  { key: "live_projects", label: "Projects list", group: "Work", fallback: realProjectGroups },
  { key: "case_studies", label: "Case studies", group: "Work", fallback: projects },
  { key: "services", label: "Services", group: "Services", fallback: defaultServiceContent },
  { key: "shop_products", label: "Themes & plugins", group: "Shop", fallback: shopProducts },
  { key: "fix_services", label: "Fix & audit services", group: "Shop", fallback: fixServices },
  { key: "affiliate_picks", label: "Affiliate picks", group: "Shop", fallback: affiliatePicks },
];

function AdminPage() {
  const { user } = Route.useRouteContext();
  const [isAdmin, setIsAdmin] = useState<boolean | null>(null);
  const [active, setActive] = useState<string>("dashboard");

  useEffect(() => {
    supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .eq("role", "admin")
      .maybeSingle()
      .then(({ data }) => setIsAdmin(!!data));
  }, [user.id]);

  const signOut = () => supabase.auth.signOut();

  if (isAdmin === null) {
    return <div className="flex min-h-screen items-center justify-center bg-background"><Loader2 className="size-6 animate-spin text-primary" /></div>;
  }
  if (!isAdmin) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6 text-center">
        <div>
          <h1 className="font-display text-2xl font-bold">No editing access</h1>
          <p className="mt-2 text-sm text-muted-foreground">You're signed in as {user.email}, which isn't the site owner's account.</p>
          <button onClick={signOut} className="btn-primary mt-6 px-5 py-2.5 text-sm">Sign out</button>
        </div>
      </main>
    );
  }

  const groups = Array.from(new Set(SECTIONS.map((s) => s.group)));
  const section = SECTIONS.find((s) => s.key === active);

  return (
    <main className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-3">
          <Link to="/" className="font-display text-lg font-bold">Naznin <span className="text-primary">Kamal</span> <span className="font-mono text-xs text-muted-foreground">/ editor</span></Link>
          <div className="flex items-center gap-2">
            <Link to="/" className="rounded-lg px-3 py-2 text-sm text-muted-foreground hover:text-foreground">View site</Link>
            <button onClick={signOut} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm"><LogOut className="size-4" /> Sign out</button>
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-8 md:grid-cols-[220px_1fr]">
        <nav className="space-y-5">
          <button onClick={() => setActive("dashboard")} className={navClass(active === "dashboard")}><LayoutDashboard className="size-4" /> Dashboard</button>
          <button onClick={() => setActive("inbox")} className={navClass(active === "inbox")}><Inbox className="size-4" /> Inquiries</button>
          <button onClick={() => setActive("outreach")} className={navClass(active === "outreach")}><Mail className="size-4" /> Email outreach</button>
          {groups.map((g) => (
            <div key={g}>
              <p className="mb-1 px-3 font-mono text-[11px] tracking-wider text-muted-foreground uppercase">{g}</p>
              {SECTIONS.filter((s) => s.group === g).map((s) => (
                <button key={s.key} onClick={() => setActive(s.key)} className={navClass(active === s.key)}>{s.label}</button>
              ))}
            </div>
          ))}
        </nav>
        <section className="min-w-0">
          {section ? (
            <SectionEditor key={section.key} contentKey={section.key} label={section.label} fallback={section.fallback} />
          ) : active === "dashboard" ? (
            <Dashboard go={setActive} />
          ) : active === "outreach" ? (
            <OutreachPanel />
          ) : (
            <InquiriesInbox />
          )}
        </section>
      </div>
    </main>
  );
}

function navClass(on: boolean) {
  return `flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm ${on ? "bg-accent text-accent-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"}`;
}

function SectionEditor({ contentKey, label, fallback }: { contentKey: string; label: string; fallback: unknown }) {
  const queryClient = useQueryClient();
  const { data: content } = useQuery(siteContentQuery);
  const original = (content?.[contentKey] ?? fallback) as Json;
  const saved = contentKey === "shop_products" && Array.isArray(original)
    ? original.map((item) => item && typeof item === "object" && !Array.isArray(item) ? withShopProductFields(item) : item)
    : original;
  const [draft, setDraft] = useState<Json>(saved);
  const [status, setStatus] = useState<"saved" | "error" | "reset" | "">("");
  const [busy, setBusy] = useState(false);
  const isCustom = content?.[contentKey] !== undefined;
  const isDirty = JSON.stringify(draft) !== JSON.stringify(saved);

  async function save() {
    setBusy(true);
    setStatus("");
    const { error } = await supabase.from("site_content").upsert({ key: contentKey, data: draft, updated_at: new Date().toISOString() });
    setBusy(false);
    if (error) {
      setStatus("error");
      toast.error(`Couldn't save "${label}"`, { description: error.message });
      return;
    }
    await queryClient.invalidateQueries({ queryKey: siteContentQuery.queryKey });
    setStatus("saved");
    toast.success(`"${label}" saved`, { description: "Your changes are live on the site now." });
  }

  async function reset() {
    if (!confirm(`Reset "${label}" to the original content? Your edits will be lost.`)) return;
    setBusy(true);
    const { error } = await supabase.from("site_content").delete().eq("key", contentKey);
    setBusy(false);
    if (error) {
      setStatus("error");
      toast.error(`Couldn't reset "${label}"`, { description: error.message });
      return;
    }
    await queryClient.invalidateQueries({ queryKey: siteContentQuery.queryKey });
    setDraft(fallback as Json);
    setStatus("reset");
    toast.success(`"${label}" reset`, { description: "Back to the original content." });
  }

  return (
    <div>
      <div className="sticky top-[57px] z-10 -mx-2 flex flex-wrap items-center justify-between gap-3 bg-background/95 px-2 py-3 backdrop-blur">
        <div>
          <h1 className="font-display text-2xl font-bold">{label}</h1>
          <p className="text-xs text-muted-foreground">
            {isCustom ? "Showing your edited version" : "Showing the original content"}
            {isDirty && <span className="ml-1 font-medium text-amber-500">· Unsaved changes</span>}
            {!isDirty && status === "saved" && <span className="ml-1 font-medium text-emerald-500">· Saved — live on the site now</span>}
            {!isDirty && status === "reset" && <span className="ml-1 font-medium text-emerald-500">· Reset to the original content</span>}
            {status === "error" && <span className="ml-1 font-medium text-destructive">· Couldn't save — see the message above</span>}
          </p>
        </div>
        <div className="flex gap-2">
          {isCustom && <button onClick={reset} disabled={busy} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm"><RotateCcw className="size-4" /> Reset</button>}
          <button onClick={save} disabled={busy || !isDirty} className="btn-primary px-4 py-2 text-sm disabled:opacity-50">{busy ? <Loader2 className="size-4 animate-spin" /> : <Save className="size-4" />} Save</button>
        </div>
      </div>
      {contentKey === "site_settings" && <FaviconUpload draft={draft} setDraft={setDraft} />}
      {contentKey === "client_quotes" && <p className="mt-4 text-sm text-muted-foreground">Suggested quotes are drafts. Replace them with the client's actual wording and only enable Approved after receiving their permission to publish.</p>}
      <div className="mt-4 rounded-2xl border border-border bg-card p-5">
        <JsonEditor value={draft} template={fallback as Json} onChange={setDraft} />
      </div>
    </div>
  );
}

function FaviconUpload({ draft, setDraft }: { draft: Json; setDraft: (v: Json) => void }) {
  const [err, setErr] = useState("");
  const current = draft && typeof draft === "object" && !Array.isArray(draft) ? draft : {};
  const url = typeof current["faviconUrl"] === "string" ? current["faviconUrl"] : "/favicon.png";
  function onFile(file: File | undefined) {
    setErr("");
    if (!file) return;
    if (!file.type.startsWith("image/")) return setErr("Please choose an image file.");
    if (file.size > 150_000) return setErr("Please use an image under 150 KB (a small square works best).");
    const reader = new FileReader();
    reader.onload = () => setDraft({ ...current, faviconUrl: String(reader.result) });
    reader.readAsDataURL(file);
  }
  return (
    <div className="mt-4 flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-card p-5">
      <img src={url} alt="Current site icon" className="size-12 rounded-lg border border-border bg-background object-contain p-1" />
      <div className="text-sm">
        <label className="btn-primary cursor-pointer px-4 py-2 text-sm">
          Upload new icon
          <input type="file" accept="image/png,image/x-icon,image/svg+xml,image/jpeg,image/webp" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        </label>
        <p className="mt-2 text-xs text-muted-foreground">Square PNG or SVG, under 150 KB. Press Save to publish it.</p>
        {err && <p className="mt-1 text-xs text-destructive">{err}</p>}
      </div>
    </div>
  );
}

type Inquiry = { id: string; name: string; company: string | null; email: string; service: string; message: string; wants_meeting: boolean; preferred_time: string | null; created_at: string; status: string; notes: string | null; replied_at: string | null };

function waitLabel(iso: string) {
  const h = Math.floor((Date.now() - new Date(iso).getTime()) / 36e5);
  return h < 24 ? `${Math.max(h, 0)}h` : `${Math.floor(h / 24)}d`;
}

const inquiriesQuery = {
  queryKey: ["admin-inquiries"],
  queryFn: async () => {
    const { data, error } = await supabase.from("client_inquiries").select("*").order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as Inquiry[];
  },
};

function Dashboard({ go }: { go: (k: string) => void }) {
  const { data: rows } = useQuery(inquiriesQuery);
  const { data: content } = useQuery(siteContentQuery);
  const list = rows ?? [];
  const weekAgo = Date.now() - 7 * 864e5;
  const count = (arr: unknown) => (Array.isArray(arr) ? arr.length : 0);
  const liveGroups = (content?.["live_projects"] ?? realProjectGroups) as { projects?: unknown[] }[];
  const liveCount = Array.isArray(liveGroups) ? liveGroups.reduce((n, g) => n + count(g?.projects), 0) : 0;
  const stats = [
    { label: "Need a reply", value: list.filter((r) => r.status === "new").length, to: "inbox" },
    { label: "This week", value: list.filter((r) => new Date(r.created_at).getTime() > weekAgo).length, to: "inbox" },
    { label: "Meeting requests", value: list.filter((r) => r.wants_meeting && r.status !== "archived").length, to: "inbox" },
    { label: "Total inquiries", value: list.length, to: "inbox" },
  ];
  const quick = [
    { icon: FolderKanban, label: `Projects list (${liveCount})`, key: "live_projects" },
    { icon: FolderKanban, label: `Case studies (${count(content?.["case_studies"] ?? projects)})`, key: "case_studies" },
    { icon: ShoppingBag, label: `Themes & plugins (${count(content?.["shop_products"] ?? shopProducts)})`, key: "shop_products" },
    { icon: ShoppingBag, label: `Fix & audit services (${count(content?.["fix_services"] ?? fixServices)})`, key: "fix_services" },
    { icon: ShoppingBag, label: `Affiliate picks (${count(content?.["affiliate_picks"] ?? affiliatePicks)})`, key: "affiliate_picks" },
  ];
  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Dashboard</h1>
      <p className="text-xs text-muted-foreground">A quick look at your leads and content.</p>
      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <button key={s.label} onClick={() => go(s.to)} className="rounded-2xl border border-border bg-card p-5 text-left hover:border-primary">
            <p className="font-display text-3xl font-bold">{rows ? s.value : "–"}</p>
            <p className="mt-1 text-xs text-muted-foreground">{s.label}</p>
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="font-semibold">Latest inquiries</h2>
          {list.length === 0 ? <p className="mt-3 text-sm text-muted-foreground">No inquiries yet.</p> : (
            <ul className="mt-3 divide-y divide-border">
              {list.slice(0, 5).map((r) => (
                <li key={r.id} className="flex items-center justify-between gap-3 py-2.5 text-sm">
                  <span className="min-w-0 truncate">{r.name} <span className="text-muted-foreground">· {r.service}</span></span>
                  <StatusPill status={r.status} />
                </li>
              ))}
            </ul>
          )}
          <button onClick={() => go("inbox")} className="mt-3 text-sm text-primary hover:underline">Open inbox →</button>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="font-semibold">Manage projects & shop</h2>
          <ul className="mt-3 space-y-1">
            {quick.map((q) => (
              <li key={q.key}>
                <button onClick={() => go(q.key)} className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-left text-sm hover:bg-secondary">
                  <q.icon className="size-4 text-primary" /> {q.label}
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">Use "Add" at the bottom of each list to add a new project or product.</p>
        </div>
      </div>
    </div>
  );
}

function StatusPill({ status }: { status: string }) {
  const tone = status === "new" ? "border-primary/40 text-primary" : status === "replied" ? "border-emerald-500/40 text-emerald-500" : "border-border text-muted-foreground";
  return <span className={`shrink-0 rounded-full border px-2 py-0.5 font-mono text-[11px] capitalize ${tone}`}>{status}</span>;
}

function csvCell(v: unknown) {
  return `"${String(v ?? "").replace(/"/g, '""')}"`;
}

function InquiriesInbox() {
  const queryClient = useQueryClient();
  const { data: rows } = useQuery(inquiriesQuery);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | "new" | "replied" | "archived" | "meeting">("all");
  const refresh = () => queryClient.invalidateQueries({ queryKey: inquiriesQuery.queryKey });

  async function update(id: string, patch: { status?: string; notes?: string }) {
    const full = patch.status ? { ...patch, replied_at: patch.status === "replied" ? new Date().toISOString() : null } : patch;
    const { error } = await supabase.from("client_inquiries").update(full).eq("id", id);
    if (error) {
      toast.error("Couldn't update", { description: error.message });
      return;
    }
    toast.success("Updated");
    refresh();
  }
  async function remove(id: string) {
    if (!confirm("Delete this inquiry?")) return;
    const { error } = await supabase.from("client_inquiries").delete().eq("id", id);
    if (error) {
      toast.error("Couldn't delete", { description: error.message });
      return;
    }
    refresh();
  }

  const shown = (rows ?? []).filter((r) => {
    if (filter === "meeting" ? !r.wants_meeting : filter !== "all" && r.status !== filter) return false;
    const t = q.trim().toLowerCase();
    return !t || [r.name, r.email, r.company, r.service, r.message].some((f) => f?.toLowerCase().includes(t));
  });

  function exportCsv() {
    const head = ["Date", "Name", "Email", "Company", "Service", "Status", "Meeting", "Preferred time", "Message", "Notes"];
    const lines = shown.map((r) => [new Date(r.created_at).toISOString(), r.name, r.email, r.company, r.service, r.status, r.wants_meeting ? "yes" : "no", r.preferred_time, r.message, r.notes].map(csvCell).join(","));
    const blob = new Blob([[head.map(csvCell).join(","), ...lines].join("\n")], { type: "text/csv" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `inquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
  }

  const filters = ["all", "new", "replied", "archived", "meeting"] as const;
  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold">Inquiries</h1>
          <p className="text-xs text-muted-foreground">Everything sent through your contact form.</p>
        </div>
        <button onClick={exportCsv} disabled={!shown.length} className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm disabled:opacity-50"><Download className="size-4" /> Export CSV</button>
      </div>
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <label className="relative min-w-52 flex-1">
          <Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, email, message…" className="w-full rounded-lg border border-border bg-background/60 py-2 pr-3 pl-9 text-sm outline-none focus:border-primary" />
        </label>
        {filters.map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`rounded-full border px-3 py-1.5 text-xs capitalize ${filter === f ? "border-primary bg-accent text-accent-foreground" : "border-border text-muted-foreground"}`}>{f === "meeting" ? "Meeting requested" : f === "new" ? `Needs reply (${(rows ?? []).filter((r) => r.status === "new").length})` : f}</button>
        ))}
      </div>
      {rows === undefined ? (
        <Loader2 className="mt-8 size-5 animate-spin text-primary" />
      ) : shown.length === 0 ? (
        <p className="mt-8 text-sm text-muted-foreground">No inquiries match.</p>
      ) : (
        <ul className="mt-6 space-y-3">
          {shown.map((r) => (
            <li key={r.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{r.name}{r.company && <span className="text-muted-foreground"> · {r.company}</span>}</p>
                  <a href={`mailto:${r.email}?subject=${encodeURIComponent(`Re: your ${r.service} inquiry`)}`} className="text-sm text-primary hover:underline">{r.email}</a>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-border bg-secondary px-2.5 py-1 font-mono text-[11px]">{r.service}</span>
                  <select aria-label="Status" value={r.status} onChange={(e) => update(r.id, { status: e.target.value })} className="rounded-md border border-border bg-background px-2 py-1 text-xs">
                    <option value="new">New</option>
                    <option value="replied">Replied</option>
                    <option value="archived">Archived</option>
                  </select>
                  <button aria-label="Delete inquiry" onClick={() => remove(r.id)} className="rounded-md p-1.5 text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></button>
                </div>
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm text-muted-foreground">{r.message}</p>
              <p className="mt-3 font-mono text-[11px] text-muted-foreground">
                {new Date(r.created_at).toLocaleString()}
                {r.wants_meeting && ` · Meeting requested${r.preferred_time ? `: ${r.preferred_time}` : ""}`}
                {r.status === "new" && <span className="ml-1 font-medium text-amber-500">· Waiting {waitLabel(r.created_at)}</span>}
                {r.status === "replied" && r.replied_at && ` · Replied ${new Date(r.replied_at).toLocaleDateString()}`}
              </p>
              <textarea
                defaultValue={r.notes ?? ""}
                placeholder="Private notes (saved when you click away)"
                onBlur={(e) => e.target.value !== (r.notes ?? "") && update(r.id, { notes: e.target.value })}
                className="mt-3 min-h-16 w-full rounded-lg border border-border bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary"
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
