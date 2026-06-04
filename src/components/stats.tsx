import { Section, Eyebrow } from "@/components/ui/section";

export interface Stat { value: string; label: string; }
export interface StatsProps { eyebrow?: string; title?: string; items?: Stat[]; }

export function Stats({
  eyebrow = "By the numbers",
  title = "Trusted by teams that ship",
  items = [
    { value: "12k+", label: "Developers" },
    { value: "98%", label: "Would recommend" },
    { value: "40ms", label: "Avg response" },
    { value: "4.9/5", label: "Average rating" },
  ],
}: StatsProps) {
  return (
    <Section className="bg-surface">
      <div className="max-w-xl"><Eyebrow>{eyebrow}</Eyebrow><h2 className="text-3xl font-semibold text-ink sm:text-4xl">{title}</h2></div>
      <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-theme border border-line bg-line lg:grid-cols-4">
        {items.map((s, i) => (
          <div key={i} className="bg-bg p-8">
            <p className="font-heading text-4xl font-semibold text-primary">{s.value}</p>
            <p className="mt-1 text-sm text-muted">{s.label}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
