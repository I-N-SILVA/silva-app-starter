import { Section, Eyebrow } from "@/components/ui/section";

export interface FaqItem { q: string; a: string; }
export interface FaqProps { eyebrow?: string; title?: string; items?: FaqItem[]; }

export function Faq({
  eyebrow = "FAQ",
  title = "Questions, answered",
  items = [
    { q: "How do I install a component?", a: "Run the shadcn add command shown on each block, or copy the file straight from the registry." },
    { q: "Can I change the colors?", a: "Yes. Everything is driven by CSS variables, so re-theming a whole project is one file." },
    { q: "Does it work with dark mode?", a: "Out of the box. Toggle the dark class and the tokens switch automatically." },
    { q: "Can I use it commercially?", a: "Of course. It is your library. Use it on every client project you like." },
  ],
}: FaqProps) {
  return (
    <Section>
      <div className="max-w-xl"><Eyebrow>{eyebrow}</Eyebrow><h2 className="text-3xl font-semibold text-ink sm:text-4xl">{title}</h2></div>
      <div className="mx-auto mt-8 max-w-2xl divide-y divide-line">
        {items.map((it, i) => (
          <details key={i} className="group py-4">
            <summary className="flex cursor-pointer list-none items-center justify-between font-medium text-ink">
              {it.q}
              <span className="text-muted transition group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm text-muted">{it.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
