import { Section, Eyebrow } from "@/components/ui/section";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";

export interface AccordionFaqItem { q: string; a: string; }
export interface AccordionFaqProps { eyebrow?: string; title?: string; items?: AccordionFaqItem[]; }

export function AccordionFaq({
  eyebrow = "FAQ",
  title = "Frequently asked",
  items = [
    { q: "Is it accessible?", a: "Yes. This accordion is built on Radix UI, so keyboard and screen-reader support come for free." },
    { q: "Can I open multiple at once?", a: "Set the Accordion type to multiple instead of single. One prop, done." },
    { q: "Does it animate?", a: "Yes, the open and close heights animate smoothly via tailwindcss-animate." },
    { q: "Can I theme it?", a: "Of course. It uses your CSS variable tokens like everything else." },
  ],
}: AccordionFaqProps) {
  return (
    <Section>
      <div className="max-w-xl"><Eyebrow>{eyebrow}</Eyebrow><h2 className="text-3xl font-semibold text-ink sm:text-4xl">{title}</h2></div>
      <div className="mx-auto mt-8 max-w-2xl">
        <Accordion type="single" collapsible defaultValue="item-0">
          {items.map((it, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{it.q}</AccordionTrigger>
              <AccordionContent>{it.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </Section>
  );
}
