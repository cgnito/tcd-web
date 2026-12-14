import { InlineText } from "@/components/article/inline-text";
import { Container } from "@/components/ui/container";
import { article } from "@/content/article";
import { siteConfig } from "@/lib/site";

const links = [
  { label: "GitHub repository", href: siteConfig.githubUrl },
  { label: "Benchmark methodology", href: siteConfig.benchmarkDocsUrl },
  { label: "Raw results", href: siteConfig.benchmarkResultsUrl },
];

export function ArticleHeader() {
  return (
    <header className="border-b border-ink/15">
      <Container className="pb-14 pt-12 sm:pb-16 sm:pt-16 lg:pb-20 lg:pt-20">
        <div className="max-w-[1000px]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
            <p className="eyebrow text-ash">{article.eyebrow}</p>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
              Technical write-up / Experimental implementation
            </p>
          </div>

          <h1 className="mt-9 max-w-[960px] text-balance text-[clamp(2.75rem,7vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.055em]">
            {article.title}
          </h1>

          <div className="mt-6 flex flex-wrap items-baseline gap-x-3 gap-y-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
              Written by
            </span>
            <a
              href={siteConfig.author.xUrl}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-baseline gap-1.5 text-sm font-medium text-ink underline decoration-ink/30 decoration-1 underline-offset-4 transition-colors hover:decoration-ink focus-visible:outline-ink"
            >
              {siteConfig.author.displayName}
              <span
                aria-hidden="true"
                className="text-[10px] text-ash transition-colors group-hover:text-ink"
              >
                ↗
              </span>
            </a>
            <span
              aria-hidden="true"
              className="hidden h-3 w-px translate-y-0.5 bg-ink/15 sm:block"
            />
            <a
              href={`mailto:${siteConfig.author.email}`}
              className="break-all font-mono text-[11px] text-ash underline decoration-ink/20 decoration-1 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink focus-visible:outline-ink"
            >
              {siteConfig.author.email}
            </a>
          </div>

          <p className="mt-5 max-w-[700px] text-lg leading-relaxed text-ash sm:text-xl">
            {article.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink/15 pt-5">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
              TCD project
            </span>
            <span aria-hidden="true" className="hidden h-3 w-px bg-ink/15 sm:block" />
            {links.map((link) => (
              <a
                key={link.href}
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
            ))}
          </div>
        </div>

        <div className="mt-12 max-w-[720px] space-y-5 border-t border-ink/15 pt-8 sm:mt-14">
          {article.intro.map((paragraph) => (
            <p
              key={paragraph}
              className="text-[1.0625rem] leading-[1.8] text-ink/80"
            >
              <InlineText text={paragraph} />
            </p>
          ))}
        </div>
      </Container>
    </header>
  );
}
