import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-ink/15">
      <Container className="flex flex-col gap-8 py-10 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <p className="font-display text-lg font-semibold leading-none tracking-[-0.03em]">
              TCD
            </p>
            <span aria-hidden="true" className="flex gap-1">
              <span className="size-1.5 bg-teal" />
              <span className="size-1.5 bg-amber" />
              <span className="size-1.5 bg-coral" />
            </span>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-ink/55">
            An educational project about constrained decoding, token by token.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:items-end">
          <a
            href={siteConfig.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/60 transition-colors hover:text-ink"
          >
            github.com/cgnito/tcd
            <span
              aria-hidden="true"
              className="text-xs transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
          <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45">
            Built in the open
          </p>
        </div>
      </Container>
    </footer>
  );
}
