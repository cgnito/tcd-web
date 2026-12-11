import Link from "next/link";
import { Container } from "@/components/ui/container";
import { MobileNav } from "@/components/mobile-nav";
import { navigation, siteConfig } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/15 bg-paper/95 backdrop-blur-sm">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="TCD home"
          className="group flex min-w-0 items-center gap-3"
        >
          <span className="font-display text-[1.4rem] font-semibold leading-none tracking-[-0.04em]">
            TCD
          </span>
          <span
            aria-hidden="true"
            className="size-1.5 shrink-0 bg-teal transition-colors group-hover:bg-coral"
          />
          <span className="hidden truncate border-l border-ink/15 pl-3 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/50 xl:inline">
            Understanding constrained decoding
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {navigation.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 rounded-token border border-ink/25 px-3.5 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.14em] transition-colors hover:border-ink hover:bg-ink hover:text-paper"
          >
            GitHub
            <span
              aria-hidden="true"
              className="text-xs leading-none transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </nav>

        <MobileNav />
      </Container>
    </header>
  );
}
