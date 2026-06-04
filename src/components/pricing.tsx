import { Check } from "lucide-react";
import { Section, Eyebrow } from "@/components/ui/section";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface PricingPlan { name: string; price: string; period?: string; features: string[]; highlighted?: boolean; cta?: string; }
export interface PricingProps { eyebrow?: string; title?: string; plans?: PricingPlan[]; }

export function Pricing({
  eyebrow = "Pricing",
  title = "Simple, honest pricing",
  plans = [
    { name: "Starter", price: "$0", period: "/mo", features: ["1 project", "Community support", "Core components"] },
    { name: "Pro", price: "$19", period: "/mo", highlighted: true, cta: "Most popular", features: ["Unlimited projects", "Priority support", "All components", "New drops first"] },
    { name: "Studio", price: "$49", period: "/mo", features: ["Everything in Pro", "Team seats", "Private registry"] },
  ],
}: PricingProps) {
  return (
    <Section>
      <div className="max-w-xl"><Eyebrow>{eyebrow}</Eyebrow><h2 className="text-3xl font-semibold text-ink sm:text-4xl">{title}</h2></div>
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {plans.map((p, i) => (
          <div key={i} className={cn("flex h-full flex-col rounded-theme border p-7", p.highlighted ? "border-primary bg-bg shadow-xl shadow-black/5 ring-1 ring-primary" : "border-line bg-bg")}>
            <p className="text-sm font-semibold uppercase tracking-wide text-muted">{p.name}</p>
            <p className="mt-3 font-heading text-4xl font-semibold text-ink">{p.price}<span className="text-base font-normal text-muted">{p.period}</span></p>
            <ul className="mt-6 space-y-3 text-sm text-ink">
              {p.features.map((f, j) => <li key={j} className="flex gap-2"><Check className="h-5 w-5 text-accent" />{f}</li>)}
            </ul>
            <div className="mt-7 pt-2"><Button variant={p.highlighted ? "primary" : "outline"} className="w-full">{p.cta || "Choose"}</Button></div>
          </div>
        ))}
      </div>
    </Section>
  );
}
