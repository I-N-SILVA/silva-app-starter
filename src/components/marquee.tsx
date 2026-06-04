import { Section } from "@/components/ui/section";

export interface MarqueeProps {
  title?: string;
  items?: string[];
  speed?: number; // seconds per loop
}

export function Marquee({
  title = "Trusted by teams everywhere",
  items = ["Northwind", "Acme", "Globex", "Umbra", "Initech", "Hooli", "Soylent", "Vehement"],
  speed = 28,
}: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <Section>
      {title && <p className="mb-8 text-center text-sm font-medium uppercase tracking-[0.18em] text-muted">{title}</p>}
      <style>{`@keyframes su-marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }`}</style>
      <div className="relative overflow-hidden" style={{ maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)", WebkitMaskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)" }}>
        <div className="flex w-max gap-12 whitespace-nowrap" style={{ animation: `su-marquee ${speed}s linear infinite` }}>
          {row.map((item, i) => (
            <span key={i} className="font-heading text-2xl font-semibold text-muted/60">{item}</span>
          ))}
        </div>
      </div>
    </Section>
  );
}
