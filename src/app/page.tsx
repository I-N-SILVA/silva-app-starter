// Demo landing page, composed from the bundled studio-ui components.
// Replace this with your app. Components live in src/components, design tokens in globals.css.
import { NavbarGlass } from "@/components/navbar-glass";
import { HeroAurora } from "@/components/hero-aurora";
import { LogoCloud } from "@/components/logo-cloud";
import { FeatureGrid } from "@/components/feature-grid";
import { Bento } from "@/components/bento";
import { Stats } from "@/components/stats";
import { Pricing } from "@/components/pricing";
import { Testimonials } from "@/components/testimonials";
import { AccordionFaq } from "@/components/accordion-faq";
import { Cta } from "@/components/cta";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <main>
      <NavbarGlass brand="Silva" cta="Get started" />
      <HeroAurora
        badge="App starter"
        title="Start your next app, already beautiful"
        subtitle="Next.js, Tailwind, your studio-ui design system and effects pack, all wired up and AI-native from the first commit."
        primaryCta="Use this template"
        secondaryCta="Browse components"
      />
      <LogoCloud />
      <FeatureGrid />
      <Bento />
      <Stats />
      <Pricing />
      <Testimonials />
      <AccordionFaq />
      <Cta />
      <Footer brand="Silva" />
    </main>
  );
}
