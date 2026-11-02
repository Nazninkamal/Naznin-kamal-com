import { useState } from "react";
import { Expand, Monitor, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import type { Screenshot } from "@/lib/projects";

export function ProjectScreenshotGallery({ screenshots, projectName, domain }: {
  screenshots: Screenshot[]; projectName: string; domain: string;
}) {
  const [selected, setSelected] = useState<Screenshot | null>(null);
  const isMobile = (shot: Screenshot) => /mobile|phone/i.test(`${shot.caption} ${shot.image}`);
  const desktop = screenshots.filter((shot) => !isMobile(shot));
  const mobile = screenshots.filter(isMobile);

  const renderShot = (shot: Screenshot, phone: boolean) => (
    <figure key={shot.image} className={phone ? "mx-auto w-full max-w-[240px]" : "min-w-0"}>
      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div className="flex h-10 items-center gap-2 border-b border-border px-3 text-muted-foreground">
          {phone ? <Smartphone className="size-3.5 shrink-0" /> : <Monitor className="size-3.5 shrink-0" />}
          <span className="min-w-0 truncate font-mono text-[10px]">{phone ? "Mobile" : domain}</span>
          <Button variant="ghost" size="icon" className="ml-auto size-7 shrink-0" aria-label={`Expand ${shot.caption || projectName}`} title="Expand screenshot" onClick={() => setSelected(shot)}>
            <Expand className="size-3.5" />
          </Button>
        </div>
        <Button variant="ghost" className={`block h-auto w-full overflow-hidden rounded-none p-0 ${shot.image === "/case-studies/gogifte-desktop.jpg" ? "aspect-[131/58]" : shot.image === "/case-studies/gogifte-mobile.jpg" ? "aspect-[9/11]" : phone ? "aspect-[390/844]" : "aspect-[16/10]"}`} aria-label={`View ${shot.caption || projectName}`} onClick={() => setSelected(shot)}>
          <img src={shot.image} alt={shot.caption || `${projectName} website`} loading="lazy" className="h-full w-full object-cover object-top" />
        </Button>
      </div>
      {shot.caption && <figcaption className="mt-3 text-xs leading-relaxed text-muted-foreground">{shot.caption}</figcaption>}
    </figure>
  );

  return (
    <section aria-label="Screenshots" className="border-b border-border py-10">
      <p className="font-mono text-xs text-primary">PROJECT GALLERY</p>
      <div className={`mt-6 grid items-start gap-6 ${desktop.length && mobile.length ? "lg:grid-cols-[minmax(0,1fr)_240px]" : "grid-cols-1"}`}>
        {desktop.length > 0 && <div className="min-w-0 space-y-6">{desktop.map((shot) => renderShot(shot, false))}</div>}
        {mobile.length > 0 && <div className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-1">{mobile.map((shot) => renderShot(shot, true))}</div>}
      </div>
      <Dialog open={selected !== null} onOpenChange={(open) => { if (!open) setSelected(null); }}>
        <DialogContent aria-describedby={undefined} className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-6xl gap-3 overflow-hidden rounded-lg p-4">
          <DialogTitle className="pr-8 text-sm">{selected?.caption || projectName}</DialogTitle>
          <div className="min-h-0 overflow-auto">
            {selected && <img src={selected.image} alt={selected.caption || projectName} className="mx-auto h-auto max-h-[75dvh] max-w-full object-contain" />}
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}