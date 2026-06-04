import { Sparkles, Globe, Lock, LineChart } from "lucide-react";
import { Section, Eyebrow } from "@/components/ui/section";
import { cn } from "@/lib/utils";

export interface BentoProps { eyebrow?: string; title?: string; }

export function Bento({ eyebrow = "Highlights", title = "A little bit of everything" }: BentoProps) {
  const tile = "rounded-theme border border-line p-7 overflow-hidden relative";
  return (
    <Section className="bg-surface">
      <div className="max-w-xl"><Eyebrow>{eyebrow}</Eyebrow><h2 className="text-3xl font-semibold text-ink sm:text-4xl">{title}</h2></div>
      <div className="mt-10 grid auto-rows-[180px] gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className={cn(tile, "bg-primary text-bg lg:col-span-2 lg:row-span-2 flex flex-col justify-between")}>
          <Globe className="h-7 w-7 opacity-80" />
          <div>
            <p className="font-heading text-2xl font-semibold">Built for the whole world</p>
            <p className="mt-2 max-w-sm text-sm opacity-80">Responsive, fast and localisable. Looks right on every screen from day one.</p>
          </div>
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/40 blur-2xl" />
        </div>
        <div className={cn(tile, "bg-bg flex flex-col justify-between")}>
          <LineChart className="h-6 w-6 text-accent" />
          <div><p className="font-heading text-xl font-semibold text-ink">Analytics ready</p><p className="mt-1 text-sm text-muted">Drop in your tag and go.</p></div>
        </div>
        <div className={cn(tile, "bg-bg flex flex-col justify-between")}>
          <Lock className="h-6 w-6 text-accent" />
          <div><p className="font-heading text-xl font-semibold text-ink">Secure by default</p><p className="mt-1 text-sm text-muted">Sensible, safe patterns.</p></div>
        </div>
        <div className={cn(tile, "bg-accent text-white lg:col-span-2 flex items-center justify-between")}>
          <div><p className="font-heading text-2xl font-semibold">Ship today</p><p className="mt-1 text-sm opacity-90">Copy, theme, deploy.</p></div>
          <Sparkles className="h-10 w-10 opacity-90" />
        </div>
      </div>
    </Section>
  );
}
