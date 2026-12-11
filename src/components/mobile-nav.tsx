"use client";

import { useEffect, useRef, useState } from "react";
import { navigation, siteConfig } from "@/lib/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={open ? "Close navigation" : "Open navigation"}
        onClick={() => setOpen((current) => !current)}
        className="grid size-10 place-items-center rounded-token border border-ink/20 text-ink transition-colors hover:border-ink hover:bg-ink/5"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 20 20"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          {open ? (
            <path d="M5 5l10 10M15 5L5 15" />
          ) : (
            <path d="M3 6h14M3 10h14M3 14h14" />
          )}
        </svg>
      </button>

      <div
        id="mobile-navigation"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-ink/15 bg-paper px-5 pb-6 pt-3 shadow-[0_28px_36px_-32px_rgba(24,38,48,0.45)]"
      >
        <nav aria-label="Mobile primary">
          <ul className="divide-y divide-ink/10 border-y border-ink/10">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between py-4 font-display text-lg font-medium tracking-tight"
                >
                  {item.label}
                  <span aria-hidden="true" className="font-mono text-sm text-teal">
                    ↓
                  </span>
                </a>
              </li>
            ))}
            <li>
              <a
                href={siteConfig.githubUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-4 font-display text-lg font-medium tracking-tight"
              >
                GitHub
                <span aria-hidden="true" className="font-mono text-sm text-teal">
                  ↗
                </span>
              </a>
            </li>
          </ul>
        </nav>
        <p className="mt-5 max-w-xs text-sm leading-relaxed text-ink/55">
          The full interactive walkthrough is being built in a later phase.
        </p>
      </div>
    </div>
  );
}
