"use client";
import { motion } from "framer-motion";
import { ArrowRight, Star, Zap, Check } from "lucide-react";
import { Container } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export interface AppHeroProps {
  badge?: string;
  title?: string;
  subtitle?: string;
  primaryCta?: string;
  secondaryCta?: string;
  screenshot?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export function AppHero({
  badge = "Framer Motion",
  title = "The dashboard your team will love",
  subtitle = "Powerful, fast and beautiful. Everything in one place, with motion that feels alive.",
  primaryCta = "Start free",
  secondaryCta = "Book a demo",
  screenshot = "https://picsum.photos/seed/apphero/1200/760",
}: AppHeroProps) {
  return (
    <section className="overflow-hidden border-b border-line bg-surface">
      <Container className="py-20 text-center sm:py-28">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
          <Badge variant="soft" className="mb-5"><Zap className="h-3.5 w-3.5" /> {badge}</Badge>
          <h1 className="mx-auto max-w-3xl text-4xl font-semibold leading-[1.05] text-ink sm:text-6xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-xl text-lg text-muted">{subtitle}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg">{primaryCta} <ArrowRight className="h-4 w-4" /></Button>
            <Button size="lg" variant="outline">{secondaryCta}</Button>
          </div>
        </motion.div>

        <div className="relative mx-auto mt-14 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease }}
            className="overflow-hidden rounded-theme border border-line shadow-2xl shadow-black/10"
          >
            <img src={screenshot} alt="App screenshot" className="w-full" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20, x: -10 }} animate={{ opacity: 1, y: 0, x: 0 }} transition={{ duration: 0.6, delay: 0.5, ease }}
            className="absolute -left-4 top-12 hidden rounded-theme border border-line bg-bg p-3 shadow-xl sm:flex sm:items-center sm:gap-2">
            <span className="rounded-full bg-accent/12 p-1.5 text-accent"><Check className="h-4 w-4" /></span>
            <span className="text-sm font-medium text-ink">Task completed</span>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20, x: 10 }} animate={{ opacity: 1, y: 0, x: 0 }} transition={{ duration: 0.6, delay: 0.7, ease }}
            className="absolute -right-4 bottom-12 hidden rounded-theme border border-line bg-bg p-3 shadow-xl sm:flex sm:items-center sm:gap-2">
            <span className="flex gap-0.5 text-accent">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}</span>
            <span className="text-sm font-medium text-ink">4.9 rating</span>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
