# TCD — Understanding Constrained Decoding

An educational website about constrained decoding: how a language model can be
restricted to generate only tokens that keep its output inside a defined
structure.

This repository currently contains the Phase 1 foundation: project setup, design
tokens, a responsive page shell, and the homepage hero. The full article and
interactive walkthrough are later phases.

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
├── components/           # Page sections and reusable UI components
├── content/              # Editorial copy and illustrative demo data
└── lib/                  # Site configuration and shared constants
```

Project decisions, phases, and acceptance criteria live in `PLAN.md`.
