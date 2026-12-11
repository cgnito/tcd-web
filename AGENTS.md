<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## TCD project conventions

- This site is a long-form technical article, not a SaaS landing page. Keep the page cohesive and editorial.
- Use only black, white, and neutral greys. Do not introduce accent colours, gradients, or coloured diagrams.
- Use IBM Plex Sans for prose and UI, and IBM Plex Mono for code, tokens, labels, and metrics.
- Article copy lives in `src/content/article.ts`. The walkthrough storyboard and preview data live in `src/content/walkthrough.ts`.
- The walkthrough is an illustrative simulation. Do not present invented logits or probabilities as real model output.
- The constraint filters token choices; it does not generate text. Valid logits stay unchanged, invalid logits become `-inf`, and softmax gives masked tokens zero probability.
- TCD supports only a subset of regex and JSON Schema. Do not imply full specification support or guaranteed completion from a locally valid prefix.
- Follow `plan.md` for phases and acceptance criteria. Implement one phase at a time.
- Before completing a phase, run `npm run lint`, `npm run typecheck`, and `npm run build`.
- Prefer the existing Next.js, TypeScript, and Tailwind setup. Do not add UI, icon, animation, CMS, or backend dependencies without a concrete reason.
