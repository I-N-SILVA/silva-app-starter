import { Section, Eyebrow } from "@/components/ui/section";

// Demonstrates the effects pack (src/registry/lib/effects.css), harvested from Ian's projects.
// Import effects.css once (globals), then use the .fx-* classes anywhere.

const TILES: { name: string; node: React.ReactNode }[] = [
  { name: "fx-gradient-text", node: <span className="fx-gradient-text font-heading text-2xl font-bold" style={{ backgroundImage: "linear-gradient(90deg,var(--color-primary),var(--color-accent),var(--color-primary))" }}>Gradient</span> },
  { name: "fx-float", node: <div className="fx-float h-12 w-12 rounded-theme bg-accent" /> },
  { name: "fx-blob", node: <div className="fx-blob h-14 w-14 bg-primary" /> },
  { name: "fx-pulse-glow", node: <div className="fx-pulse-glow h-12 w-12 rounded-full bg-accent" /> },
  { name: "fx-shine", node: <button className="fx-shine rounded-theme bg-primary px-4 py-2 text-sm font-semibold text-bg">Hover me</button> },
  { name: "fx-tilt", node: <div className="fx-tilt rounded-theme border border-line bg-surface px-5 py-4 text-sm text-ink">Hover to tilt</div> },
  { name: "fx-glitch", node: <span className="fx-glitch font-heading text-2xl font-bold text-ink">GLITCH</span> },
  { name: "fx-flicker", node: <span className="fx-flicker font-heading text-2xl font-bold text-accent">flicker</span> },
  { name: "fx-shimmer", node: <div className="fx-shimmer h-10 w-32 rounded-theme" /> },
  { name: "fx-scanline", node: <div className="fx-scanline rounded-theme bg-ink px-5 py-4 text-sm font-medium text-bg">scanline</div> },
  { name: "fx-march", node: <div className="fx-march px-5 py-4 text-sm text-ink" style={{ color: "var(--color-accent)" }}><span className="text-ink">marching ants</span></div> },
  { name: "fx-kenburns", node: <div className="h-16 w-28 overflow-hidden rounded-theme border border-line"><img src="https://loremflickr.com/300/200/city?lock=3" alt="" className="fx-kenburns h-full w-full object-cover" /></div> },
];

export interface EffectsShowcaseProps { eyebrow?: string; title?: string; }

export function EffectsShowcase({ eyebrow = "Effects pack", title = "Animations harvested from your projects" }: EffectsShowcaseProps) {
  return (
    <Section>
      <div className="max-w-xl"><Eyebrow>{eyebrow}</Eyebrow><h2 className="text-3xl font-semibold text-ink sm:text-4xl">{title}</h2></div>
      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {TILES.map((t) => (
          <div key={t.name} className="flex min-h-32 flex-col items-center justify-center gap-3 rounded-theme border border-line bg-bg p-6">
            <div className="flex flex-1 items-center justify-center">{t.node}</div>
            <code className="text-[11px] text-muted">{t.name}</code>
          </div>
        ))}
      </div>
      <p className="mt-6 text-sm text-muted">Add any class to an element. The pack lives in <code>effects.css</code>, imported once globally.</p>
    </Section>
  );
}
