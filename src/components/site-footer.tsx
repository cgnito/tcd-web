import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

const links = [
  { label: "Source repository", href: siteConfig.githubUrl },
  { label: "Benchmark methodology", href: siteConfig.benchmarkDocsUrl },
  { label: "Benchmark results", href: siteConfig.benchmarkResultsUrl },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/15">
      <Container className="grid gap-10 py-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <div className="flex items-baseline gap-3">
            <p className="font-mono text-lg font-medium leading-none tracking-[-0.04em]">
              TCD
            </p>
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-ash">
              Tiny Constrained Decoder
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-ash">
            An educational implementation of token-level constrained decoding.
          </p>
        </div>

        <nav aria-label="Project links">
          <ul className="flex flex-col gap-2 md:items-end">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-ash transition-colors hover:text-ink"
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className="text-xs transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
