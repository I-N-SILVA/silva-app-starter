import { Section } from "@/components/ui/section";

export interface LogoCloudProps { title?: string; logos?: string[]; }

export function LogoCloud({
  title = "Trusted by great companies",
  logos = ["Northwind", "Acme", "Globex", "Umbra", "Initech", "Hooli"],
}: LogoCloudProps) {
  return (
    <Section>
      <p className="text-center text-sm font-medium uppercase tracking-[0.18em] text-muted">{title}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
        {logos.map((name, i) => (
          <span key={i} className="font-heading text-xl font-semibold text-muted/70 transition hover:text-ink">{name}</span>
        ))}
      </div>
    </Section>
  );
}
