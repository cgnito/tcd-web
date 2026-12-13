# TCD — Building a Constrained Decoder from Scratch

A monochrome, article-first website about [TCD](https://github.com/cgnito/tcd),
a small Python implementation of token-level constrained decoding.

The site explains why structured generation is difficult, how constrained
decoding works, how TCD implements regex and JSON Schema constraints, and what
the project's exploratory benchmark does and does not show.

The article is paired with a continuous interactive walkthrough that follows
four authored token decisions as they build the JSON object `{"ok": true}`.
Each cycle shows candidate logits, constraint validation, masking, softmax,
selection, and parser advancement, with the same three areas kept in view.
Playback, manual stepping, a scrub timeline, cycle markers, keyboard use, and
reduced-motion preferences are supported.

The article is written by Abdulrahmon Adebayo (Ayo), with project links and
author links at the end of the piece.

The site is static: it needs no backend, database, or environment variables.
Article copy lives in `src/content/article.ts`; walkthrough copy and candidate
data live in `src/content/walkthrough.ts`.

## Requirements

Node.js 20.9 or later.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

```bash
npm run dev        # start the development server
npm run lint       # run ESLint
npm run typecheck  # run the TypeScript compiler
npm run build      # create a production build
npm start          # serve the production build
```

## Structure

```text
src/
├── app/                  # App Router entry points, metadata, and global styles
├── components/
│   ├── article/          # Article header, body, author note, figures, formatting
│   ├── ui/               # Shared layout primitives
│   ├── walkthrough/      # Scene, candidates, playback controls, and timeline
│   └── walkthrough.tsx   # Central constrained-decoding section
├── content/              # Article copy and walkthrough data
└── lib/                  # Site configuration and navigation
```

Project decisions, phases, and acceptance criteria live in [`plan.md`](./plan.md).
