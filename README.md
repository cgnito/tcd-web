# TCD — Building a Constrained Decoder from Scratch

A monochrome, article-first website about [TCD](https://github.com/cgnito/tcd),
a small Python implementation of token-level constrained decoding.

The site explains why structured generation is difficult, how constrained
decoding works, how TCD implements regex and JSON Schema constraints, and what
the project's exploratory benchmark does and does not show.

The article is paired with an interactive walkthrough that steps through an
authored first-token decision, showing candidate logits, constraint validation,
masking, softmax, selection, and the completed JSON object. The walkthrough
supports playback, manual stepping, timeline jumps, keyboard use, and
reduced-motion preferences.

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
│   ├── article/          # Article header, body, figures, and inline formatting
│   ├── ui/               # Shared layout primitives
│   ├── walkthrough/      # Playback controls and candidate presentation
│   └── walkthrough.tsx   # Central constrained-decoding section
├── content/              # Article copy and walkthrough data
└── lib/                  # Site configuration and navigation
```

Project decisions, phases, and acceptance criteria live in [`plan.md`](./plan.md).
