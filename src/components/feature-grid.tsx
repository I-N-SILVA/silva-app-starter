import { Zap, Shield, Sparkles, Wand2, Gauge, Layers } from "lucide-react";
import { Section, Eyebrow } from "@/components/ui/section";
import { CardHover, CardTitle, CardText } from "@/components/ui/card";

const ICONS = { Zap, Shield, Sparkles, Wand2, Gauge, Layers };

export interface FeatureItem { icon?: keyof typeof ICONS; title: string; desc: string; }
export interface FeatureGridProps { eyebrow?: string; title?: string; items?: FeatureItem[]; }

export function FeatureGrid({
  eyebrow = "Why us",
  title = "Everything you need, nothing you do not",
  items = [
    { icon: "Zap", title: "Blazing fast", desc: "Tuned for speed out of the box, so every page feels instant." },
    { icon: "Wand2", title: "Effortless to theme", desc: "Change a handful of tokens and the whole thing re-skins." },
    { icon: "Shield", title: "Accessible by default", desc: "Keyboard, contrast and focus states handled for you." },
    { icon: "Layers", title: "Composable", desc: "Mix and match blocks like lego to build any page." },
    { icon: "Gauge", title: "Production ready", desc: "Battle-tested patterns, not throwaway demos." },
    { icon: "Sparkles", title: "Genuinely nice", desc: "Details that make people think you spent way longer." },
  ],
}: FeatureGridProps) {
  return (
    <Section>
      <div className="max-w-xl"><Eyebrow>{eyebrow}</Eyebrow><h2 className="text-3xl font-semibold text-ink sm:text-4xl">{title}</h2></div>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((it, i) => {
          const Icon = ICONS[it.icon || "Sparkles"];
          return (
            <CardHover key={i}>
              <div className="mb-4 inline-flex rounded-theme bg-accent/12 p-3 text-accent"><Icon className="h-5 w-5" /></div>
              <CardTitle>{it.title}</CardTitle>
              <CardText>{it.desc}</CardText>
            </CardHover>
          );
        })}
      </div>
    </Section>
  );
}
