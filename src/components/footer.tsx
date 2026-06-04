import { Container } from "@/components/ui/section";

export interface FooterColumn { title: string; links: string[]; }
export interface FooterProps { brand?: string; tagline?: string; columns?: FooterColumn[]; }

export function Footer({
  brand = "Studio",
  tagline = "Build beautiful things, faster.",
  columns = [
    { title: "Product", links: ["Components", "Templates", "Pricing", "Changelog"] },
    { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
    { title: "Legal", links: ["Privacy", "Terms", "Licenses"] },
  ],
}: FooterProps) {
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="grid gap-10 py-14 md:grid-cols-4">
        <div>
          <p className="font-heading text-lg font-semibold text-ink">{brand}</p>
          <p className="mt-2 max-w-xs text-sm text-muted">{tagline}</p>
        </div>
        {columns.map((c, i) => (
          <div key={i}>
            <p className="text-sm font-semibold text-ink">{c.title}</p>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              {c.links.map((l, j) => <li key={j}><a href="#" className="transition hover:text-ink">{l}</a></li>)}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="border-t border-line py-5 text-xs text-muted">© {new Date().getFullYear()} {brand}. All rights reserved.</Container>
    </footer>
  );
}
