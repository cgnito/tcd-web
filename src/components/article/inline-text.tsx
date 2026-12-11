const tokenPattern = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;

export function InlineText({ text }: { text: string }) {
  return (
    <>
      {text.split(tokenPattern).map((part, index) => {
        if (!part) return null;

        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }

        if (part.startsWith("`") && part.endsWith("`")) {
          return (
            <code
              key={index}
              className="whitespace-nowrap rounded-token border border-ink/10 bg-surface px-1 py-0.5 font-mono text-[0.88em] text-ink"
            >
              {part.slice(1, -1)}
            </code>
          );
        }

        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          const [, label, href] = link;
          const external = href.startsWith("http");

          return (
            <a
              key={index}
              href={href}
              className="article-link"
              {...(external
                ? { target: "_blank", rel: "noreferrer" }
                : undefined)}
            >
              {label}
            </a>
          );
        }

        return <span key={index}>{part}</span>;
      })}
    </>
  );
}
