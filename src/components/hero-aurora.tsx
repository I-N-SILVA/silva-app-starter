import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface HeroAuroraProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
}

export function HeroAurora({
  badge = "Introducing v2",
  title = "The future, beautifully simple",
  subtitle = "A living gradient, buttery motion and zero clutter. Make a first impression people do not forget.",
  primaryCta = "Get started",
  secondaryCta = "See it live",
}: HeroAuroraProps) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-ink">
      <style>{`
        @keyframes su-aurora { 0%{transform:translate(-10%,-10%) scale(1)} 50%{transform:translate(10%,8%) scale(1.25)} 100%{transform:translate(-10%,-10%) scale(1)} }
      `}</style>
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/4 top-0 h-[40rem] w-[40rem] rounded-full bg-accent/40 blur-[120px]" style={{ animation: "su-aurora 14s ease-in-out infinite" }} />
        <div className="absolute right-1/4 top-1/3 h-[32rem] w-[32rem] rounded-full bg-primary/30 blur-[120px]" style={{ animation: "su-aurora 18s ease-in-out infinite reverse" }} />
        <div className="absolute bottom-0 left-1/3 h-[28rem] w-[28rem] rounded-full bg-accent/30 blur-[120px]" style={{ animation: "su-aurora 22s ease-in-out infinite" }} />
      </div>
      <Container className="relative py-28 text-center sm:py-36">
        <div className="animate-fade-up">
          <Badge variant="outline" className="mb-5 border-white/25 text-white/90">{badge}</Badge>
          <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.05] text-white sm:text-6xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-white/70">{subtitle}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button variant="accent" size="lg">{primaryCta} <ArrowRight className="h-4 w-4" /></Button>
            <Button size="lg" variant="outline" className="border-white/25 text-white hover:bg-white/10">{secondaryCta}</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
