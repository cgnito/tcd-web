# TCD — Building a Constrained Decoder from Scratch

A monochrome, article-first website about [TCD](https://github.com/cgnito/tcd),
a small Python implementation of token-level constrained decoding.

The site explains why structured generation is difficult, how constrained
decoding works, how TCD implements regex and JSON Schema constraints, and what
the project's exploratory benchmark does and does not show.

The article is paired with a short motion graphic video explaining how TCD and
constrained decoding work. The video is served from
`public/tcd-explainer-final.mp4`.

The article is written by Abdulrahmon Adebayo (Ayo), with project links and
author links at the end of the piece. The byline email address can be copied
without opening a mail client.

The site is static: it needs no backend, database, or environment variables.
Article copy lives in `src/content/article.ts`.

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
│   └── explainer-video.tsx # Motion graphic video explainer
├── content/              # Article copy
└── lib/                  # Site configuration and navigation
```

Project decisions, phases, and acceptance criteria live in [`plan.md`](./plan.md).
