import { Star } from "lucide-react";
import { Section } from "@/components/ui/section";

export interface Testimonial { quote: string; name: string; role?: string; rating?: number; }
export interface TestimonialsProps { title?: string; items?: Testimonial[]; }

export function Testimonials({
  title = "Loved by builders",
  items = [
    { quote: "Cut our build time in half. The defaults just look right.", name: "Leo F.", role: "Founder", rating: 5 },
    { quote: "Theming is genuinely one file. I re-skinned a whole site in minutes.", name: "Nina A.", role: "Designer", rating: 5 },
    { quote: "Feels like components a senior team would ship. Rare.", name: "Marco D.", role: "Engineer", rating: 5 },
  ],
}: TestimonialsProps) {
  return (
    <Section>
      <h2 className="text-3xl font-semibold text-ink sm:text-4xl">{title}</h2>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {items.map((t, i) => (
          <figure key={i} className="h-full rounded-theme border border-line bg-surface p-6">
            <div className="flex gap-0.5 text-accent">{Array.from({ length: t.rating || 5 }).map((_, k) => <Star key={k} className="h-4 w-4 fill-current" />)}</div>
            <blockquote className="mt-4 text-ink">“{t.quote}”</blockquote>
            <figcaption className="mt-4 text-sm font-semibold text-ink">{t.name}{t.role && <span className="font-normal text-muted"> · {t.role}</span>}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
