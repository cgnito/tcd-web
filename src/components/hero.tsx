import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { TokenPreview } from "@/components/token-preview";
import { heroContent } from "@/content/home";

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ink/15">
      <div
        aria-hidden="true"
        className="blueprint-grid pointer-events-none absolute inset-0"
      />

      <Container className="relative py-16 sm:py-20 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16 xl:gap-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-teal" />
              <p className="eyebrow text-teal">{heroContent.eyebrow}</p>
            </div>

            <h1
              aria-label="Making language models follow the rules."
              className="mt-7 text-balance font-display text-[clamp(2.6rem,7.2vw,5.25rem)] font-semibold leading-[0.95] tracking-[-0.045em]"
            >
              {heroContent.titleLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <span className="block">
                the <span className="ink-highlight">{heroContent.titleAccent}</span>
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-[1.0625rem] leading-relaxed text-ink/70 sm:text-lg">
              {heroContent.description}
            </p>

            <p className="mt-5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/50">
              <span aria-hidden="true" className="size-1 shrink-0 bg-amber" />
              {heroContent.note}
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={heroContent.primaryCta.href}>
                {heroContent.primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={heroContent.secondaryCta.href}
                variant="secondary"
                external
              >
                {heroContent.secondaryCta.label}
              </ButtonLink>
            </div>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-ink/15 pt-4 font-mono text-[9px] uppercase tracking-[0.16em] text-ink/45 sm:gap-x-8">
              {heroContent.topics.map((topic) => (
                <li key={topic} className="flex items-center gap-2">
                  <span aria-hidden="true" className="size-1 bg-teal/60" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>

          <div className="w-full max-w-[520px] lg:justify-self-end">
            <TokenPreview />
          </div>
        </div>
      </Container>
    </section>
  );
}
