import { useState } from "react";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";

// Generic form editor: renders inputs for any JSON value (text, numbers,
// on/off switches, lists, and nested groups) so every content block can be
// edited without a custom form per section.
type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

const inputClass =
  "w-full rounded-lg border border-border bg-background/60 px-3 py-2 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/30";

function humanize(key: string) {
  return key.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/_/g, " ").replace(/^./, (c) => c.toUpperCase());
}

function blankLike(sample: Json | undefined): Json {
  if (typeof sample === "string") return "";
  if (typeof sample === "number") return 0;
  if (typeof sample === "boolean") return false;
  if (Array.isArray(sample)) return [];
  if (sample && typeof sample === "object") {
    return Object.fromEntries(Object.entries(sample).map(([k, v]) => [k, blankLike(v)]));
  }
  return "";
}

function itemTitle(v: Json, i: number) {
  if (v && typeof v === "object" && !Array.isArray(v)) {
    const t = v["name"] ?? v["title"] ?? v["domain"] ?? v["category"] ?? v["label"] ?? v["tag"];
    if (typeof t === "string" && t) return t;
  }
  return `Item ${i + 1}`;
}

export function JsonEditor({ value, onChange, template, field }: { value: Json; onChange: (v: Json) => void; template?: Json | undefined; field?: string }) {
  if (typeof value === "string" && field === "image") return <ImageField value={value} onChange={onChange} />;
  if (typeof value === "string") {
    return value.length > 80 || value.includes("\n") ? (
      <textarea className={`${inputClass} min-h-24`} value={value} onChange={(e) => onChange(e.target.value)} />
    ) : (
      <input className={inputClass} value={value} onChange={(e) => onChange(e.target.value)} />
    );
  }
  if (typeof value === "number") {
    return <input type="number" className={inputClass} value={value} onChange={(e) => onChange(Number(e.target.value))} />;
  }
  if (typeof value === "boolean") {
    return (
      <label className="inline-flex items-center gap-2 text-sm">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} className="size-4 accent-primary" />
        {value ? "Yes" : "No"}
      </label>
    );
  }
  if (Array.isArray(value)) {
    const sample = value[0] ?? (Array.isArray(template) ? template[0] : undefined);
    const objects = sample !== undefined && typeof sample === "object" && sample !== null;
    const move = (i: number, d: number) => {
      const next = [...value];
      const j = i + d;
      if (j < 0 || j >= next.length) return;
      [next[i], next[j]] = [next[j]!, next[i]!];
      onChange(next);
    };
    return (
      <div className="space-y-2">
        {value.map((item, i) => (
          <div key={i} className={objects ? "rounded-xl border border-border bg-background/40 p-3" : "flex items-start gap-2"}>
            {objects ? (
              <details>
                <summary className="flex cursor-pointer items-center justify-between gap-2 text-sm font-medium">
                  <span className="truncate">{itemTitle(item, i)}</span>
                  <ItemTools onUp={() => move(i, -1)} onDown={() => move(i, 1)} onRemove={() => onChange(value.filter((_, j) => j !== i))} />
                </summary>
                <div className="mt-3">
                  <JsonEditor value={item} template={sample} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} />
                </div>
              </details>
            ) : (
              <>
                <div className="flex-1">
                  <JsonEditor value={item} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} />
                </div>
                <ItemTools onUp={() => move(i, -1)} onDown={() => move(i, 1)} onRemove={() => onChange(value.filter((_, j) => j !== i))} />
              </>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => onChange([...value, blankLike(sample)])}
          className="inline-flex items-center gap-1 rounded-lg border border-dashed border-primary/50 px-3 py-1.5 text-xs text-primary hover:bg-primary/10"
        >
          <Plus className="size-3.5" /> Add
        </button>
      </div>
    );
  }
  if (value && typeof value === "object") {
    const tmpl = template && typeof template === "object" && !Array.isArray(template) ? template : {};
    const keys = Array.from(new Set([...Object.keys(tmpl), ...Object.keys(value)]));
    return (
      <div className="space-y-3">
        {keys.map((k) => (
          <div key={k}>
            <label className="mb-1 block font-mono text-[11px] tracking-wider text-muted-foreground uppercase">{humanize(k)}</label>
            <JsonEditor
              value={value[k] ?? blankLike(tmpl[k])}
              template={tmpl[k]}
              field={k}
              onChange={(v) => onChange({ ...value, [k]: v })}
            />
          </div>
        ))}
      </div>
    );
  }
  return <input className={inputClass} value="" onChange={(e) => onChange(e.target.value)} />;
}

function ItemTools({ onUp, onDown, onRemove }: { onUp: () => void; onDown: () => void; onRemove: () => void }) {
  const btn = "rounded-md p-1.5 text-muted-foreground hover:bg-secondary hover:text-foreground";
  const stop = (fn: () => void) => (e: React.MouseEvent) => {
    e.preventDefault();
    fn();
  };
  return (
    <span className="flex shrink-0 gap-0.5">
      <button type="button" aria-label="Move up" className={btn} onClick={stop(onUp)}><ArrowUp className="size-3.5" /></button>
      <button type="button" aria-label="Move down" className={btn} onClick={stop(onDown)}><ArrowDown className="size-3.5" /></button>
      <button type="button" aria-label="Remove" className={`${btn} hover:text-destructive`} onClick={stop(onRemove)}><Trash2 className="size-3.5" /></button>
    </span>
  );
}

export type { Json };

// Resizes the chosen picture in the browser and stores it inline, so it works on every host without a storage bucket.
function ImageField({ value, onChange }: { value: string; onChange: (v: Json) => void }) {
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  async function onFile(file: File | undefined) {
    setErr("");
    if (!file) return;
    if (!file.type.startsWith("image/")) return setErr("Please choose an image file.");
    setBusy(true);
    try {
      const bmp = await createImageBitmap(file);
      const scale = Math.min(1, 1600 / bmp.width);
      const c = document.createElement("canvas");
      c.width = Math.round(bmp.width * scale);
      c.height = Math.round(bmp.height * scale);
      c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
      const url = c.toDataURL("image/webp", 0.78);
      if (url.length > 900_000) return setErr("That image is too large even after shrinking. Try a smaller crop.");
      onChange(url);
    } catch {
      setErr("Couldn't read that image.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="flex flex-wrap items-start gap-3">
      {value && <img src={value} alt="" className="h-20 w-32 rounded-lg border border-border object-cover object-top" />}
      <div className="min-w-0 flex-1 space-y-2">
        <label className="btn-primary inline-flex cursor-pointer px-3 py-1.5 text-xs">
          {busy ? "Preparing…" : value ? "Replace image" : "Upload image"}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => onFile(e.target.files?.[0])} />
        </label>
        {!value.startsWith("data:") && <input className={inputClass} value={value} placeholder="…or paste an image link" onChange={(e) => onChange(e.target.value)} />}
        {err && <p className="text-xs text-destructive">{err}</p>}
      </div>
    </div>
  );
}
