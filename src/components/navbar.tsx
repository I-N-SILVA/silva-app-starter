import { Container } from "@/components/ui/section";
import { Button } from "@/components/ui/button";

export interface NavbarProps {
  brand?: string;
  links?: { label: string; href: string }[];
  cta?: string;
}

export function Navbar({
  brand = "Studio",
  links = [
    { label: "Features", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "About", href: "#" },
  ],
  cta = "Get started",
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <a href="#" className="font-heading text-lg font-semibold text-ink">{brand}</a>
        <nav className="hidden items-center gap-7 md:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-sm text-muted transition hover:text-ink">{l.label}</a>
          ))}
        </nav>
        <Button size="sm">{cta}</Button>
      </Container>
    </header>
  );
}
