import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Send, Trash2, Upload } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { sendOutreach } from "@/lib/outreach.functions";

type Contact = { id: string; name: string; email: string; company: string | null; stage: string; unsubscribed: boolean; last_emailed_at: string | null };

const contactsQuery = {
  queryKey: ["outreach-contacts"],
  queryFn: async () => {
    const { data, error } = await supabase.from("outreach_contacts").select("id,name,email,company,stage,unsubscribed,last_emailed_at").order("created_at", { ascending: false });
    if (error) throw error;
    return (data ?? []) as Contact[];
  },
};
const sendsQuery = {
  queryKey: ["outreach-sends"],
  queryFn: async () => {
    const { data, error } = await supabase.from("outreach_sends").select("id,subject,status,sent_at,outreach_contacts(name,email)").order("sent_at", { ascending: false }).limit(30);
    if (error) throw error;
    return data ?? [];
  },
};

const STAGES = ["lead", "contacted", "interested", "client", "not interested"];
const input = "w-full rounded-lg border border-border bg-background/60 px-3 py-2 text-sm outline-none focus:border-primary";

export function OutreachPanel() {
  const qc = useQueryClient();
  const { data: contacts } = useQuery(contactsQuery);
  const { data: sends } = useQuery(sendsQuery);
  const [form, setForm] = useState({ name: "", email: "", company: "" });
  const [bulk, setBulk] = useState("");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("Hi {first_name},\n\n");
  const [sending, setSending] = useState(false);
  const refresh = () => {
    qc.invalidateQueries({ queryKey: contactsQuery.queryKey });
    qc.invalidateQueries({ queryKey: sendsQuery.queryKey });
  };

  async function add(rows: { name: string; email: string; company: string | null }[]) {
    const valid = rows.filter((r) => r.name && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(r.email));
    if (!valid.length) return toast.error("Add a name and a valid email.");
    const { error } = await supabase.from("outreach_contacts").upsert(valid, { onConflict: "email", ignoreDuplicates: true });
    if (error) return toast.error("Couldn't add", { description: error.message });
    toast.success(`${valid.length} contact${valid.length > 1 ? "s" : ""} added`);
    refresh();
    return true;
  }
  async function addOne() {
    if (await add([{ name: form.name.trim(), email: form.email.trim().toLowerCase(), company: form.company.trim() || null }])) setForm({ name: "", email: "", company: "" });
  }
  async function addBulk() {
    const rows = bulk.split("\n").map((l) => l.split(",").map((s) => s.trim())).filter((p) => p.length >= 2).map(([name, email, company]) => ({ name: name ?? "", email: (email ?? "").toLowerCase(), company: company || null }));
    if (await add(rows)) setBulk("");
  }
  async function patch(id: string, p: { stage?: string }) {
    const { error } = await supabase.from("outreach_contacts").update(p).eq("id", id);
    if (error) toast.error(error.message);
    else refresh();
  }
  async function remove(id: string) {
    if (!confirm("Delete this contact?")) return;
    await supabase.from("outreach_contacts").delete().eq("id", id);
    refresh();
  }
  function toggle(id: string) {
    const s = new Set(selected);
    if (s.has(id)) s.delete(id);
    else s.add(id);
    setSelected(s);
  }
  const sendable = (contacts ?? []).filter((c) => !c.unsubscribed);
  async function send() {
    if (!selected.size) {
      toast.error("Select at least one contact.");
      return;
    }
    if (!confirm(`Send this email to ${selected.size} contact(s)?`)) return;
    setSending(true);
    try {
      const r = await sendOutreach({ data: { contactIds: [...selected], subject, body } });
      toast.success(`Sent ${r.sent}`, { description: `${r.skipped} skipped (unsubscribed), ${r.failed} failed` });
      setSelected(new Set());
      refresh();
    } catch (e) {
      toast.error("Couldn't send", { description: e instanceof Error ? e.message : String(e) });
    } finally {
      setSending(false);
    }
  }

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Email outreach</h1>
      <p className="text-xs text-muted-foreground">Keep a list of potential clients and send them personal emails from inquiries@nazninkamal.com. Every email includes an unsubscribe link.</p>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="font-semibold">Add a contact</h2>
          <div className="mt-3 grid gap-2">
            <input className={input} placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input className={input} placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <input className={input} placeholder="Company (optional)" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            <button onClick={addOne} className="btn-primary px-4 py-2 text-sm"><Plus className="size-4" /> Add</button>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="font-semibold">Add many at once</h2>
          <p className="mt-1 text-xs text-muted-foreground">One per line: Name, email, company</p>
          <textarea className={`${input} mt-3 min-h-28 font-mono text-xs`} placeholder={"Jane Doe, jane@shop.com, Jane's Shop"} value={bulk} onChange={(e) => setBulk(e.target.value)} />
          <button onClick={addBulk} className="mt-2 inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm"><Upload className="size-4" /> Import</button>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-semibold">Contacts ({contacts?.length ?? 0})</h2>
          <button onClick={() => setSelected(selected.size === sendable.length ? new Set() : new Set(sendable.map((c) => c.id)))} className="text-xs text-primary hover:underline">
            {selected.size === sendable.length && sendable.length ? "Clear selection" : "Select all"}
          </button>
        </div>
        {contacts === undefined ? <Loader2 className="mt-4 size-5 animate-spin text-primary" /> : contacts.length === 0 ? <p className="mt-3 text-sm text-muted-foreground">No contacts yet.</p> : (
          <ul className="mt-3 divide-y divide-border">
            {contacts.map((c) => (
              <li key={c.id} className="flex flex-wrap items-center gap-3 py-2.5 text-sm">
                <input type="checkbox" aria-label={`Select ${c.name}`} disabled={c.unsubscribed} checked={selected.has(c.id)} onChange={() => toggle(c.id)} />
                <div className="min-w-0 flex-1">
                  <p className="truncate">{c.name}{c.company && <span className="text-muted-foreground"> · {c.company}</span>}</p>
                  <p className="truncate text-xs text-muted-foreground">{c.email}{c.last_emailed_at && ` · last emailed ${new Date(c.last_emailed_at).toLocaleDateString()}`}</p>
                </div>
                {c.unsubscribed ? <span className="rounded-full border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground">unsubscribed</span> : (
                  <select aria-label="Stage" value={c.stage} onChange={(e) => patch(c.id, { stage: e.target.value })} className="rounded-md border border-border bg-background px-2 py-1 text-xs capitalize">
                    {STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                )}
                <button aria-label="Delete contact" onClick={() => remove(c.id)} className="rounded-md p-1.5 text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-5">
        <h2 className="font-semibold">Write an email</h2>
        <p className="mt-1 text-xs text-muted-foreground">Use {"{first_name}"}, {"{name}"} or {"{company}"} to personalise. Replies go to your Gmail.</p>
        <input className={`${input} mt-3`} placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
        <textarea className={`${input} mt-2 min-h-48`} value={body} onChange={(e) => setBody(e.target.value)} />
        <button onClick={send} disabled={sending || !selected.size || !subject.trim()} className="btn-primary mt-3 px-4 py-2 text-sm disabled:opacity-50">
          {sending ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />} Send to {selected.size} selected
        </button>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-card p-5">
        <h2 className="font-semibold">Recently sent</h2>
        {!sends?.length ? <p className="mt-3 text-sm text-muted-foreground">Nothing sent yet.</p> : (
          <ul className="mt-3 divide-y divide-border text-sm">
            {sends.map((s) => {
              const c = s.outreach_contacts as { name: string; email: string } | null;
              return (
                <li key={s.id} className="flex items-center justify-between gap-3 py-2">
                  <span className="min-w-0 truncate">{c?.name ?? "—"} <span className="text-muted-foreground">· {s.subject}</span></span>
                  <span className={`shrink-0 font-mono text-[11px] ${s.status === "sent" ? "text-emerald-500" : "text-destructive"}`}>{s.status} · {new Date(s.sent_at).toLocaleDateString()}</span>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
