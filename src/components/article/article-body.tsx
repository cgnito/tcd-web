import { ArticleFigure } from "@/components/article/article-figure";
import { AuthorNote } from "@/components/article/author-note";
import { InlineText } from "@/components/article/inline-text";
import { Container } from "@/components/ui/container";
import {
  type ArticleBlock,
  type ArticleSection,
  sections,
} from "@/content/article";

const alignClasses = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
} as const;

function ArticleBlockView({ block }: { block: ArticleBlock }) {
  switch (block.kind) {
    case "paragraph":
      return (
        <p className="text-[1.0625rem] leading-[1.8] text-ink/80">
          <InlineText text={block.text} />
        </p>
      );

    case "subheading":
      return (
        <h3 className="pt-3 text-xl font-semibold tracking-[-0.015em] text-ink">
          {block.text}
        </h3>
      );

    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return (
        <List
          className={`space-y-2 pl-5 text-[1.0625rem] leading-[1.8] text-ink/80 ${
            block.ordered ? "list-decimal" : "list-disc"
          } marker:text-ash`}
        >
          {block.items.map((item) => (
            <li key={item}>
              <InlineText text={item} />
            </li>
          ))}
        </List>
      );
    }

    case "code":
      return (
        <figure className="my-8 overflow-hidden border border-ink/15 bg-graphite text-paper">
          <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
              {block.language}
            </span>
            <span className="font-mono text-[10px] text-white/55">code</span>
          </div>
          <pre
            className="overflow-x-auto p-4 font-mono text-[12px] leading-relaxed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-paper sm:p-5"
            tabIndex={0}
            role="group"
            aria-label={`${block.language} code sample`}
          >
            <code>{block.code}</code>
          </pre>
          {block.caption ? (
            <figcaption className="border-t border-white/10 px-4 py-3 text-sm leading-relaxed text-white/60">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );

    case "figure":
      return <ArticleFigure variant={block.variant} caption={block.caption} />;

    case "note":
      return (
        <aside className="my-8 border-l-2 border-ink pl-4 sm:pl-5">
          <p className="eyebrow text-ash">{block.label}</p>
          <p className="mt-2 text-[1.0625rem] leading-[1.8] text-ink/80">
            <InlineText text={block.text} />
          </p>
        </aside>
      );

    case "project-links":
      return (
        <nav aria-label="TCD project links" className="my-8 border-t border-ink/20">
          {block.links.map((link, index) => (
            <a
              key={link.href}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group grid gap-3 border-b border-ink/15 py-5 transition-colors hover:bg-ink hover:text-paper focus-visible:bg-ink focus-visible:text-paper focus-visible:outline-paper sm:grid-cols-[2rem_minmax(0,1fr)_auto] sm:items-start sm:gap-4"
            >
              <span className="font-mono text-[10px] tracking-[0.12em] text-ash transition-colors group-hover:text-white/55 group-focus-visible:text-white/55">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block text-[1.0625rem] font-medium leading-snug">
                  {link.label}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-ash transition-colors group-hover:text-white/70 group-focus-visible:text-white/70">
                  {link.description}
                </span>
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-ash transition-colors group-hover:text-white/70 group-focus-visible:text-white/70 sm:pt-1">
                {link.meta}
                <span
                  aria-hidden="true"
                  className="ml-2 inline-block text-xs transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </span>
            </a>
          ))}
        </nav>
      );

    case "table":
      return (
        <figure className="my-8">
          <div
            className="overflow-x-auto border border-ink/15"
            role="group"
            aria-label={block.caption ?? "Scrollable data table"}
            tabIndex={0}
          >
            <table className="w-full min-w-[520px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-ink/15 bg-surface">
                  {block.head.map((cell, index) => (
                    <th
                      key={cell}
                      className={`px-4 py-3 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ash ${
                        block.align?.[index]
                          ? alignClasses[block.align[index]]
                          : "text-left"
                      }`}
                      scope="col"
                    >
                      {cell}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr
                    key={row.join("-")}
                    className="border-b border-ink/10 last:border-b-0"
                  >
                    {row.map((cell, index) => (
                      <td
                        key={cell}
                        className={`px-4 py-3 align-top leading-relaxed text-ink/80 ${
                          block.align?.[index]
                            ? alignClasses[block.align[index]]
                            : "text-left"
                        }`}
                      >
                        <InlineText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {block.caption ? (
            <figcaption className="mt-3 text-sm leading-relaxed text-ash">
              {block.caption}
            </figcaption>
          ) : null}
        </figure>
      );
  }
}

function Contents({ compact = false }: { compact?: boolean }) {
  return (
    <nav aria-label="Article contents">
      {!compact ? <p className="eyebrow text-ash">Contents</p> : null}
      <ol className={compact ? "mt-3 space-y-2" : "mt-5 border-l border-ink/15"}>
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              className={`flex gap-3 text-sm leading-snug text-ash transition-colors hover:text-ink ${
                compact
                  ? "py-1"
                  : "border-l border-transparent px-3 py-2 hover:border-ink"
              }`}
            >
              <span className="font-mono text-[10px] pt-0.5 text-ash">
                {section.number}
              </span>
              <span>{section.title}</span>
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function ArticleSectionView({ section }: { section: ArticleSection }) {
  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-heading`}
      className="scroll-mt-24 border-t border-ink/15 pt-10 first:border-t-0 first:pt-0"
    >
      <div className="flex items-baseline gap-4 sm:gap-6">
        <span className="font-mono text-[11px] tracking-[0.12em] text-ash">
          {section.number}
        </span>
        <h2
          id={`${section.id}-heading`}
          className="text-3xl font-semibold leading-tight tracking-[-0.025em] text-balance sm:text-4xl"
        >
          {section.title}
        </h2>
      </div>
      <div className="mt-8 max-w-[720px] space-y-6">
        {section.blocks.map((block, index) => (
          <ArticleBlockView key={`${section.id}-${index}`} block={block} />
        ))}
      </div>
    </section>
  );
}

export function ArticleBody() {
  return (
    <Container className="py-16 sm:py-20 lg:py-24">
      <div className="grid gap-12 lg:grid-cols-[180px_minmax(0,760px)] lg:gap-20">
        <aside className="hidden lg:block">
          <div className="sticky top-24">
            <Contents />
          </div>
        </aside>

        <div className="min-w-0">
          <details className="mb-10 border border-ink/15 px-4 py-3 lg:hidden">
            <summary className="flex cursor-pointer items-center justify-between font-mono text-[10px] uppercase tracking-[0.14em] text-ash">
              Article contents
              <span aria-hidden="true" className="text-sm">
                +
              </span>
            </summary>
            <Contents compact />
          </details>

          <div className="space-y-14 sm:space-y-16">
            {sections.map((section) => (
              <ArticleSectionView key={section.id} section={section} />
            ))}
            <AuthorNote />
          </div>
        </div>
      </div>
    </Container>
  );
}
