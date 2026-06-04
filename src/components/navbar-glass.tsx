import { Button } from "@/components/ui/button";

export interface NavbarGlassProps {
  brand?: string;
  links?: { label: string; href: string }[];
  cta?: string;
}

export function NavbarGlass({
  brand = "Studio",
  links = [
    { label: "Features", href: "#" },
    { label: "Pricing", href: "#" },
    { label: "Docs", href: "#" },
  ],
  cta = "Get started",
}: NavbarGlassProps) {
  return (
    <div className="sticky top-4 z-40 px-4">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 rounded-full border border-line bg-bg/70 px-3 py-2 pl-5 shadow-lg shadow-black/5 backdrop-blur-xl">
        <a href="#" className="font-heading text-sm font-semibold text-ink">{brand}</a>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-sm text-muted transition hover:text-ink">{l.label}</a>
          ))}
        </nav>
        <Button size="sm" className="rounded-full">{cta}</Button>
      </div>
    </div>
  );
}
