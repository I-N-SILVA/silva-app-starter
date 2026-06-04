import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export interface CtaProps { title?: string; subtitle?: string; primaryCta?: string; secondaryCta?: string; }

export function Cta({
  title = "Ready to build something amazing?",
  subtitle = "Start with the kit, make it yours, ship it today.",
  primaryCta = "Get started",
  secondaryCta = "Talk to us",
}: CtaProps) {
  return (
    <Section>
      <div className="relative overflow-hidden rounded-theme bg-primary px-8 py-16 text-center text-bg sm:px-16">
        <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-accent/40 blur-3xl" />
        <div className="relative">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold sm:text-4xl">{title}</h2>
          <p className="mx-auto mt-4 max-w-xl opacity-80">{subtitle}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="accent" size="lg">{primaryCta} <ArrowRight className="h-4 w-4" /></Button>
            <Button size="lg" variant="outline" className="border-bg/30 text-bg hover:bg-bg/10">{secondaryCta}</Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
