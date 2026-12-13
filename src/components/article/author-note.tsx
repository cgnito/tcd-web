import { siteConfig } from "@/lib/site";

const links = [
  { label: "GitHub", href: siteConfig.author.githubUrl },
  { label: "X", href: siteConfig.author.xUrl },
  { label: "LinkedIn", href: siteConfig.author.linkedinUrl },
];

export function AuthorNote() {
  return (
    <section
      id="author"
      aria-labelledby="author-heading"
      className="scroll-mt-24 pt-14 sm:pt-16"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3 border-t border-ink/20 pt-5">
        <p className="eyebrow text-ash">About the author</p>
        <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ash">
          End of article
        </p>
      </div>

      <div className="mt-6 border border-ink/20 p-6 sm:p-8">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
          Written by
        </p>
        <h2
          id="author-heading"
          className="mt-3 text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl"
        >
          {siteConfig.author.displayName}
        </h2>
        <p className="mt-4 max-w-[540px] text-[1.0625rem] leading-[1.8] text-ink/80">
          {siteConfig.author.description}
        </p>

        <nav aria-label="Author links" className="mt-6 border-t border-ink/15 pt-4">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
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
      </div>
    </section>
  );
}
