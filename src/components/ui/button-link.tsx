import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "border border-ink bg-ink text-paper hover:border-teal hover:bg-teal",
  secondary:
    "border border-ink/25 bg-transparent text-ink hover:border-ink hover:bg-ink/5",
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  external?: boolean;
  className?: string;
}) {
  const linkProps = external
    ? { target: "_blank", rel: "noreferrer" }
    : undefined;

  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-3 rounded-token px-5 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.16em] transition-colors duration-200 ${variantStyles[variant]} ${className}`}
      {...linkProps}
    >
      {children}
      <span
        aria-hidden="true"
        className={`text-[13px] leading-none transition-transform duration-200 ${
          external
            ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            : "group-hover:translate-x-0.5"
        }`}
      >
        {external ? "↗" : "→"}
      </span>
    </a>
  );
}
