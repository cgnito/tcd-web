# TCD Web — Project Plan

## 1. Project Overview

**Project:** TCD — Tiny Constrained Decoder  
**Repository:** `tcd-web`  
**Implementation repository:** [cgnito/tcd](https://github.com/cgnito/tcd)

### Purpose

Build an interactive technical article about TCD, a small Python implementation of token-level constrained decoding. The site should explain the problem, the mechanics, the implementation, and the experimental evidence behind the project.

It is not a SaaS landing page. It is a long-form engineering write-up with one carefully designed interactive walkthrough near the beginning.

### Article

**Title:** Building a Constrained Decoder from Scratch  
**Description:** A first-principles look at how language models can be guided to produce structured output, one token at a time.

### Audience

- Developers who understand basic programming but may not know constrained decoding.
- Readers interested in structured generation, tokenisation, finite automata, and JSON parsing.
- Developers who want to see how a constrained decoder works below the API level.

### Core message

> Constrained decoding does not generate structure. It restricts which tokens the model is allowed to choose at each step.

---

## 2. Product Principles

### Article first

The page is one cohesive article. The header, introduction, walkthrough, and technical sections should read as a single editorial experience. Avoid disconnected marketing sections, feature grids, and dashboard-like decoration.

### The walkthrough is the centrepiece

The interactive walkthrough should teach the generation loop by stepping through actual authored states. It must be more than an animation. Readers should be able to play, pause, step, reset, and scrub through the sequence.

The model is not run in the browser. All logits, probabilities, and constraint states are deterministic illustrative data, clearly labelled as such.

### Technically accurate

Every explanation must agree with TCD's actual implementation.

Important facts:

- The model produces logits over its vocabulary at each generation step.
- The constraint determines which token IDs are valid from the current state.
- Invalid logits are replaced with negative infinity (`-inf`).
- Valid logits remain unchanged.
- Softmax gives masked tokens zero probability.
- The decoding strategy selects from the remaining valid tokens.
- The selected token is appended to the output.
- The constraint state is updated using the token's complete decoded text.
- The process repeats.

TCD supports:

- Regex constraints compiled from an NFA to a DFA.
- A subset of JSON Schema enforced by an incremental JSON parser.
- Token-level constraint checking.
- Additive invalid-logit masking during generation.

TCD does not provide unrestricted global lookahead or backtracking. A locally valid token does not prove that a complete valid sequence remains reachable.

### Honest demonstrations

Do not present illustrative numbers as real model measurements. Do not invent benchmarks, dates, author names, or capabilities. Clearly separate simplified explanations from implementation details.

### Controlled scope

Implement one phase at a time. Do not add a backend, authentication, database, live-model playground, analytics, or unnecessary libraries.

---

## 3. Design Direction

### Visual language

Strict black-and-white editorial design:

- White page background.
- Near-black primary text.
- Neutral grey secondary text.
- Thin grey borders and dividers.
- Near-black panels with white text for technical visualisations and code.
- No teal, coral, amber, blue, green, purple, gradients, or other accent colours.
- Visual interest comes from typography, spacing, contrast, borders, and layout.

### Typography

- IBM Plex Sans for body copy, headings, and interface text.
- IBM Plex Mono for code, tokens, labels, metrics, and technical annotations.

Typography should be confident and readable, not decorative.

### Layout

- Narrow reading column for long-form prose.
- Wider canvas for figures, code, tables, and the walkthrough.
- Thin rules between major sections.
- Generous vertical spacing.
- Minimal, restrained navigation.
- Responsive layouts that do not simply shrink desktop diagrams.

### Avoid

- SaaS hero sections.
- Feature cards and feature grids.
- Rounded card stacks.
- Decorative animation loops.
- Fake statistics or marketing claims.
- Excessive navigation.
- Stock illustrations.

### Current tokens

| Role | Value |
|---|---|
| Paper | `#ffffff` |
| Ink | `#0a0a0a` |
| Graphite | `#161616` |
| Surface | `#f4f4f4` |
| Fog | `#e6e6e6` |
| Ash | `#6b6b6b` |

The palette is exposed through Tailwind theme tokens in `src/app/globals.css`.

---

## 4. Content Architecture

### Page order

1. Site header with TCD wordmark, minimal navigation, and GitHub link.
2. Article header with title, author byline, description, project metadata, source links, and introduction.
3. Interactive constrained decoding walkthrough with four continuous token cycles.
4. Article body with ten sections:

   1. Why I built TCD.
   2. What is constrained decoding?
   3. Where the constraint fits.
   4. How TCD represents constraints.
   5. The tokenisation complication.
   6. What I learned building it.
   7. Limitations.
   8. Experiments and benchmarks.
   9. Conclusion.
   10. Explore the project.

5. Personal author note with GitHub, X, and LinkedIn links.
6. Site footer with project and benchmark links.

### Content source

The article lives in `src/content/article.ts` as typed structured data. The page renders it through small article components. A lightweight inline formatter supports bold text, inline code, and links. No CMS or content framework is needed.

The walkthrough storyboard, candidate scores, and deterministic states live in `src/content/walkthrough.ts`.

---

## 5. Technical Foundation

### Stack

- Next.js 16.5.1 with the App Router.
- React 19.3.1.
- TypeScript 5.
- Tailwind CSS 4.3.3 through `@tailwindcss/turbopack`.
- ESLint 10.16.0.

### Structure

```text
src/
├── app/                  # App Router entry points, metadata, global styles
├── components/
│   ├── article/          # Article header, body, author note, figures, formatting
│   ├── ui/               # Shared layout primitives
│   ├── site-header.tsx
│   ├── mobile-nav.tsx
│   ├── site-footer.tsx
│   ├── walkthrough/
│   │   ├── walkthrough-candidates.tsx
│   │   ├── walkthrough-controls.tsx
│   │   └── walkthrough-scene.tsx
│   └── walkthrough.tsx
├── content/              # Article copy and walkthrough data
└── lib/                  # Site configuration and navigation
```

### Engineering guidelines

- Keep content, presentation, and interaction logic separate.
- Use semantic HTML and accessible controls.
- Prefer lightweight dependencies. No UI, icon, or animation libraries without a clear reason.
- Keep the project readable and easy to modify.
- Verify with lint, typecheck, and a production build after each phase.

---

# 6. Development Roadmap

Phases are completed in order. A phase is marked complete only when its acceptance criteria are satisfied.

## Phase 1 — Foundation and Editorial Direction

**Status:** Completed

### Purpose

Redirect the existing warm-coloured landing page into a monochrome, article-first technical publication, and establish the real content source and walkthrough placement.

### Implemented

- Replaced the warm palette with white, near-black, and neutral greys.
- Removed teal, coral, amber, gradients, the blueprint grid, and the typographic highlight.
- Switched typography to IBM Plex Sans and IBM Plex Mono only.
- Removed the SaaS hero, static token preview, concept strip, and old home content.
- Restructured the page around the article.
- Added an editorial article header with title, description, source links, and the supplied introduction.
- Added a central dark walkthrough section with a designed static preview of the Phase 2 experience.
- Wrote the full article as structured content in `src/content/article.ts`.
- Added static diagrams for the generation pipeline, logit masking, regex automata, parser state, and tokenisation.
- Added the strict benchmark table, the fence-stripping caveat, latency, and truncation notes.
- Updated the shared header, mobile navigation, footer, metadata, favicon, and site configuration.
- Replaced `PLAN.md` with this canonical `plan.md`.
- Updated `README.md` and `AGENTS.md` to describe the new direction.

### Acceptance criteria

- [x] The application builds successfully.
- [x] The design uses only black, white, and neutral greys.
- [x] The page is article-first, not landing-page-first.
- [x] The article header and introduction are implemented.
- [x] The walkthrough has a clearly established central place.
- [x] The article content lives in a maintainable content source.
- [x] The benchmark result is presented as exploratory and includes the fence-stripping caveat.
- [x] The old hero, token preview, concept strip, and warm design language are removed.
- [x] `PLAN.md` is removed in favour of `plan.md`.
- [x] The project passes lint, typecheck, and production build.

### Deliverable

A responsive, monochrome, article-first website with real article content and a clearly labelled walkthrough preview.

### Completion record

**Completed:** 11 December 2026

**Design and content decisions:**

- The site now uses a strict monochrome system. Emphasis comes from scale, spacing, borders, and black-and-white inversion rather than colour.
- IBM Plex Sans and IBM Plex Mono replace the previous display/body/mono pairing. This keeps the site closer to an engineering notebook than a marketing page.
- The introduction uses the supplied copy. No author name or publication date was invented.
- The walkthrough is presented as an illustrative simulation. The preview shows step 4 of the 8-step storyboard and explicitly says that the controls arrive in Phase 2. No fake playable controls are rendered.
- The article uses typed structured data rather than a CMS or MDX dependency.
- The benchmark section reports the strict raw-output results and the fence-stripped comparison. It does not claim that TCD is faster or universally better.
- Static diagrams are labelled and use deterministic illustrative values. The walkthrough preview values are internally consistent: the generated output is ready for a property name, `"age"` and `"is_student"` are the remaining required properties, and all other displayed candidates are masked.

**Files created:**

- `plan.md`
- `src/content/article.ts`
- `src/content/walkthrough.ts`
- `src/components/walkthrough.tsx`
- `src/components/article/article-header.tsx`
- `src/components/article/article-body.tsx`
- `src/components/article/article-figure.tsx`
- `src/components/article/inline-text.tsx`

**Files modified:**

- `README.md`
- `AGENTS.md`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `src/app/icon.svg`
- `src/components/site-header.tsx`
- `src/components/mobile-nav.tsx`
- `src/components/site-footer.tsx`
- `src/lib/site.ts`

**Files removed:**

- `PLAN.md`
- `src/components/hero.tsx`
- `src/components/token-preview.tsx`
- `src/components/concept-strip.tsx`
- `src/components/ui/button-link.tsx`
- `src/content/home.ts`

**Verification:**

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed. The homepage is prerendered as static content.
- Production server served the page with HTTP 200.
- Browser checks at 1440, 820, 390, and 320 pixels found no page-level horizontal overflow and no console or page errors.
- A computed-style scan found no non-greyscale text, background, or border colours in the rendered page.
- The mobile menu opened, closed with Escape, and returned focus to its trigger.
- The article table of contents contained all nine sections.
- Keyboard focus reached the walkthrough link with a visible focus state.

**Known issues:**

- The walkthrough is a static preview, not a playable simulator.
- The article uses no author name or publication date because none was supplied.
- Benchmark figures should be rechecked against the committed repository results during the final accuracy review.
- The regex and JSON Schema support descriptions deliberately describe only the implemented subset.

**Next phase:** Phase 2 — Interactive Constrained Decoding Walkthrough (completed).

---

## Phase 2 — Interactive Constrained Decoding Walkthrough

**Status:** Completed

### Purpose

Turn the static walkthrough preview into the central playable explanation of the generation loop.

### Deliverable

A deterministic, accessible, 8-step interactive walkthrough that shows how a JSON object is generated under a constraint.

### Dependencies

Phase 1 complete.

### Implemented

- Replaced the static preview with a client-side playback state machine.
- Added all eight authored states, from the prompt to the completed JSON object.
- Computed masked logits and softmax probabilities from the shared illustrative candidate set.
- Added play, pause, previous, next, reset, replay, and jump-to-step controls.
- Added visible current-step, progress, output, candidate, and constraint-state updates.
- Added keyboard focus styles, `aria-live` step announcements, and `aria-current` timeline state.
- Kept autoplay manual, capped at the final step, and cleaned up its timer on every transition.
- Added mobile candidate cards and responsive controls that avoid page-level overflow.
- Labelled scores and probabilities as illustrative and distinguished the displayed first-token cycle from the final completed state.

### Example scenario

Schema:

```json
{
  "type": "object",
  "properties": {
    "name": { "type": "string" },
    "age": { "type": "integer" },
    "is_student": { "type": "boolean" }
  },
  "required": ["name", "age", "is_student"],
  "additionalProperties": false
}
```

Final illustrative output:

```json
{
  "name": "Ada",
  "age": 21,
  "is_student": true
}
```

### Storyboard

1. **The task** — Show the prompt and simplified schema.
2. **The model predicts** — Show the current context and illustrative candidate logits.
3. **The constraint checks candidates** — Show the current parser state and which candidates are valid.
4. **Invalid logits are masked** — Show invalid logits becoming `-inf`. Valid logits remain unchanged.
5. **Probabilities are calculated** — Show softmax probabilities; masked tokens have zero probability.
6. **A token is selected** — Show one valid token being appended to the output.
7. **The constraint state updates** — Show the parser/automaton advancing by the token's full decoded text.
8. **Generation completes** — Repeat until the example is complete and valid.

### Data model

Extend `src/content/walkthrough.ts` into a deterministic sequence of authored states. The implemented shape is:

```ts
type WalkthroughPhase =
  | "task"
  | "predict"
  | "check"
  | "mask"
  | "probability"
  | "select"
  | "advance"
  | "complete";

type WalkthroughCandidate = {
  token: string;
  logit: number;
  valid: boolean;
  maskedLogit: number;
  probability: number;
};

type WalkthroughStep = {
  id: string;
  number: string;
  title: string;
  phase: WalkthroughPhase;
  narration: string;
  output: string;
  constraint: {
    context: string;
    expecting: string;
    requiredRemaining: string[];
    note: string;
  };
  candidates: WalkthroughCandidate[];
  selectedToken?: string;
};
```

Rules for the data:

- Every state must be internally consistent.
- A selected token must be present in the candidate set and must be valid.
- The output after a selection must equal the previous output plus the selected token.
- Constraint state must advance to reflect the selected token.
- Probability mass must be distributed only over valid candidates.
- The final state must produce the complete valid JSON object.

### Controls

- Play.
- Pause.
- Previous step.
- Next step.
- Reset.
- Timeline scrub.
- Visible current step number and title.
- Visible progress.

Every control must work. Previous and reset must restore real earlier states, not only change labels.

### Technical requirements

- Do not run model inference in the browser.
- Label the experience as an illustrative simulation.
- Make the distinction between model logits and constraint filtering clear.
- Keep valid logits unchanged during masking.
- Use negative infinity for invalid logits.
- Show zero probability after softmax for masked tokens.
- Use the token's complete decoded text when advancing the constraint.
- Explain that local validity is not a guarantee of global completion.

### Accessibility

- Keyboard-operable controls.
- Visible focus states.
- `aria-live` announcements for step changes that are not too noisy.
- Pause control for autoplay.
- Respect `prefers-reduced-motion`.
- Mobile layout that keeps the output, candidates, and constraint state readable.

### Acceptance criteria

- [x] All 8 steps are implemented.
- [x] All controls work correctly.
- [x] The sequence is deterministic.
- [x] Every displayed state is technically consistent.
- [x] The final output is valid against the example schema.
- [x] The simulation is clearly labelled as illustrative.
- [x] The experience works on desktop and mobile.
- [x] The walkthrough is keyboard accessible and respects reduced motion.
- [x] Lint, typecheck, and production build pass.

### Completion record

**Completed:** 11 December 2026

**Design and content decisions:**

- The walkthrough shows one complete first-token cycle, then advances to the finished JSON example. It does not pretend to replay every intermediate token.
- Candidate probabilities are computed from the valid logits at module load. The same candidate set is reused, while each phase reveals only the columns relevant to that step.
- The whitespace candidate is displayed as a quoted blank rather than a control glyph, so it remains legible in IBM Plex Mono.
- The selected token is marked `selected` on selection and `consumed` after the constraint state advances.
- The constraint state remains local to the walkthrough. The article still states that local validity is not a guarantee of global completion.
- Autoplay is opt-in. It uses a single cleaned-up timeout, pauses on manual navigation, and stops at the final step.

**Files created:**

- `src/components/walkthrough/walkthrough-controls.tsx`
- `src/components/walkthrough/walkthrough-candidates.tsx`

**Files modified:**

- `src/content/walkthrough.ts`
- `src/components/walkthrough.tsx`
- `plan.md`
- `README.md`

**Files removed:**

- None.

**Verification:**

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed. The homepage is prerendered as static content.
- Production server served the page with HTTP 200.
- Browser checks at 1440, 820, 390, and 320 pixels found no page-level horizontal overflow, no console or page errors, and no non-greyscale colours.
- Next, previous, reset, timeline jump, play, pause, and replay were exercised. Previous and reset restored the authored states.
- Autoplay advanced from step 1 to step 2 and paused on demand. Playing from step 7 stopped at step 8 with the replay control shown.
- Candidate status changed correctly across raw logits, validity, masking, softmax, selection, and consumption.
- The final output parsed as the expected JSON object with `name`, `age`, and `is_student`.
- Reduced-motion mode reported near-zero transition and animation durations and automatic scrolling.

**Known issues:**

- The walkthrough does not animate the remaining tokens between the opening brace and the final object.
- Benchmark figures remain subject to the final accuracy review in Phase 4.

**Next phase:** Phase 3 — Technical Article Presentation and Deeper Diagrams (completed).

---

## Phase 3 — Technical Article Presentation and Deeper Diagrams

**Status:** Completed

### Purpose

Strengthen the article's technical presentation with richer code examples, diagrams, and reading aids, without changing the core narrative.

### Work

- Add focused code excerpts from the actual TCD implementation where they clarify a concept.
- Improve the regex/NFA/DFA diagram and the incremental parser diagram.
- Add a tokenisation diagram that shows how one token can advance multiple constraint transitions.
- Add a masking/softmax diagram tied to the walkthrough's example.
- Add section-level anchors and active-section navigation if it improves reading.
- Add references or further-reading links where useful.
- Preserve the article's honest, first-person tone.

### Acceptance criteria

- [x] Diagrams are accurate and readable on mobile and desktop.
- [x] Code examples match the actual implementation.
- [x] Technical explanations are consistent with the walkthrough and benchmark section.
- [x] No marketing copy or invented capabilities are introduced.
- [x] Lint, typecheck, and production build pass.

### Completion record

**Completed:** 13 December 2026

**Design and content decisions:**

- The article now follows the current implementation: model scoring, constraint lookup, masking, sampling, and constraint consumption are described as separate responsibilities.
- Code excerpts come from `decoder.py`, `constraints/regex.py`, `constraints/token_index.py`, and `json_parser/state.py`. Captions identify the source file and explain the relevant behaviour.
- The regex diagram uses the actual DFA states for `yes|no` (`q0` to `q5`). It also distinguishes a consumable but incomplete token (`ye`) from a complete match (`yes`).
- The parser diagram uses the nested prefix `{"user": {` and shows the required-property check that filters a closing brace even though it is structurally listed as a next symbol.
- The tokenisation diagram shows complete decoded text being checked against the DFA, including a multi-transition token, an incomplete prefix, a rejected token, and an excluded special token.
- The masking diagram uses an illustrative first-token candidate set with a quoted whitespace token. It is tied to the walkthrough conceptually, not presented as real model output.
- The benchmark section now states that all six constrained failures were truncations and that every completed constrained output was schema-valid.
- Existing section anchors were retained. Additional active-section navigation was not added because it was optional and did not justify extra interaction code.

**Files created:**

- None.

**Files modified:**

- `src/content/article.ts`
- `src/components/article/article-figure.tsx`
- `plan.md`

**Files removed:**

- None.

**Verification:**

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed. The homepage is prerendered as static content.
- Production server served the page with HTTP 200.
- Browser checks at 1440, 820, 390, and 320 pixels found no page-level horizontal overflow, no console or page errors, and no non-greyscale colours.
- All five article figures were inspected at desktop and mobile widths. Wide tables scroll inside their own containers.
- Verified the rendered page contains the decoder excerpt, regex `_can_consume` excerpt, atomic parser `consume` excerpt, tokenizer excerpt, DFA state paths, parser prefix, required-property note, tokenisation cases, and the benchmark truncation caveat.

**Known issues:**

- None identified for Phase 3.

**Next phase:** Phase 4 — Polish and Quality (completed).

---

## Phase 4 — Polish and Quality

**Status:** Completed

### Purpose

Prepare the article for publication and review the whole experience end to end.

### Work

- Responsive testing at desktop, tablet, and narrow mobile widths.
- Accessibility review: headings, focus, keyboard, contrast, reduced motion, landmarks.
- Performance checks for fonts, CSS, and static assets.
- Metadata and social sharing review.
- Final technical accuracy review of the article, benchmark numbers, and links.
- Verify all external links.
- Review the production build locally.
- Confirm the walkthrough remains usable on mobile.

### Acceptance criteria

- [x] No known blocking layout or interaction bugs.
- [x] The walkthrough remains usable on mobile.
- [x] Keyboard and reduced-motion behaviour are verified.
- [x] Metadata and links are correct.
- [x] Benchmark numbers match the committed repository results.
- [x] Production build succeeds.
- [x] The production build is reviewed locally; public deployment awaits a host and URL.

### Completion record

**Completed:** 13 December 2026

**Design and content decisions:**

- Corrected the article so constrained generation stops on constraint completion or the token limit; EOS handling was not attributed to the constrained loop.
- Added `additionalProperties: false` to the walkthrough schema so step 7's statement about permitted property names matches the schema.
- Renamed step 8 from “Generation continues” to “Generation completes”.
- Raised low-contrast muted text to meet WCAG AA contrast at normal text sizes.
- Added keyboard focus and scroll access to horizontally scrollable code samples, data tables, and diagram tables on narrow screens.
- Added explicit column scopes to the two diagram tables.
- Updated `README.md` to describe the finished site rather than a phase in progress.
- No canonical URL or social image was added because no final deployment URL or suitable image was supplied. The available Open Graph and Twitter title/description metadata is correct. “TCD project” remains the project attribution already used by the article; no invented individual author or publication date was added.

**Files created:**

- None.

**Files modified:**

- `README.md`
- `plan.md`
- `src/content/article.ts`
- `src/content/walkthrough.ts`
- `src/components/article/article-body.tsx`
- `src/components/article/article-figure.tsx`
- `src/components/walkthrough.tsx`
- `src/components/walkthrough/walkthrough-candidates.tsx`
- `src/components/walkthrough/walkthrough-controls.tsx`

**Files removed:**

- None.

**Verification:**

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed. The homepage remains prerendered as static content.
- Production server served the page with HTTP 200.
- Browser checks at 1440, 1024, 820, 768, 390, and 320 pixels found no page-level horizontal overflow, console errors, page errors, or failed requests.
- Every horizontally scrollable region on narrow screens was keyboard-focusable and scrolled with arrow keys.
- Computed contrast checks found no failures at desktop, tablet, or mobile widths, including every walkthrough step and the open mobile navigation.
- The mobile navigation opened with `aria-expanded` state, moved focus to the first menu link on Tab, closed with Escape while returning focus to its trigger, closed after link activation, and did not overflow.
- Walkthrough previous, next, reset, replay, timeline jump, autoplay pause, and final-step behaviour passed. The final output parsed as valid JSON with all three required properties.
- Reduced-motion mode reported near-zero transition and animation durations and automatic scrolling.
- All internal anchors resolved and no duplicate IDs were present.
- The five external links returned HTTP 200.
- The published benchmark analyzer reported 75 observations: normal `7/25` schema-valid, retry `10/25`, constrained `19/25`; fence-stripped sensitivity was `23/25`, `24/25`, and `19/25` respectively. These match the article.
- Initial production load used no external network origins and no image assets beyond the SVG icon. Fonts, CSS, and JavaScript were served with long-lived immutable caching; the HTML response carried `s-maxage=31536000`.

**Known issues:**

- The walkthrough shows the first-token decision and then the completed object; it does not animate intermediate tokens.
- The benchmark remains a small exploratory CPU experiment with one model and five tasks.
- Public deployment, the final canonical URL, and a social preview image remain outside this repository until a host and image are selected.

**Next phase:** Phase 5 — Author identity and continuous walkthrough (completed).

---

## Phase 5 — Author Identity and Continuous Walkthrough

**Status:** Completed

### Purpose

Complete the publication details and turn the walkthrough from a first-token
demonstration into a continuous, multi-cycle explanation of the decoding loop.

### Work

- Replace the lessons section with the supplied first-person reflection.
- Add Abdulrahmon Adebayo (Ayo) as the article author, with a byline, author note,
  and GitHub, X, and LinkedIn links.
- Add a distinct `Explore the project` section with source, release, benchmark
  methodology, raw results, and personal X links.
- Rebuild the walkthrough around four authored token decisions that produce
  `{"ok": true}`.
- Keep the prompt, schema, generated output, candidates, and parser state visible
  across all cycles.
- Add a scrub timeline, four cycle markers, continuous playback, and per-phase
  reveal animations.
- Explain the constrained stopping condition and the token-limit/error cases.

### Acceptance criteria

- [x] The article byline and bottom author section are present and accurate.
- [x] The lessons copy covers the supplied reflection and future work.
- [x] The Explore section is the final article section and includes all required links.
- [x] The walkthrough runs through all four token cycles continuously.
- [x] Timeline scrubbing, cycle markers, playback, stepping, and reset work.
- [x] Every displayed state remains internally consistent and labelled illustrative.
- [x] The monochrome editorial design, responsive layout, keyboard access, and
  reduced-motion behaviour are preserved.
- [x] Lint, typecheck, and production build pass.

### Completion record

**Completed:** 13 December 2026

**Design and content decisions:**

- The walkthrough now uses 26 authored beats: setup, six phases for each of four
  token decisions, and a completion state. The phase order is predict, check,
  mask, softmax, select, and advance.
- The selected token sequence is `{"ok"`, `:`, ` true`, and `}`. The generated
  output is shown compactly as `{"ok": true}`.
- Candidate probabilities are computed with softmax over the valid logits only.
  Invalid candidates keep a masked logit of `-∞` and probability zero.
- The parser state is displayed before consumption during selection and after
  consumption during advancement.
- The completion state states that the constrained loop stops when
  `constraint.is_complete()` is true, without waiting for EOS, and distinguishes
  that from `max_tokens` truncation and the empty-valid-token `ValueError`.
- The author name and social links are site configuration data. No photo,
  biography, job title, company, or publication date was invented.
- The Explore section uses a monochrome link index rather than a generic call to
  action, keeping the article ending editorial.
- No new dependencies were added.

**Files created:**

- `src/components/article/author-note.tsx`
- `src/components/walkthrough/walkthrough-scene.tsx`

**Files modified:**

- `README.md`
- `plan.md`
- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/components/article/article-body.tsx`
- `src/components/article/article-header.tsx`
- `src/components/walkthrough.tsx`
- `src/components/walkthrough/walkthrough-candidates.tsx`
- `src/components/walkthrough/walkthrough-controls.tsx`
- `src/content/article.ts`
- `src/content/walkthrough.ts`
- `src/lib/site.ts`

**Files removed:**

- None.

**Verification:**

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed. The homepage remains prerendered as static content.
- Browser checks at 1440, 820, 390, and 320 pixels found no page-level horizontal
  overflow, console errors, or page errors.
- Playback, pause, previous, next, reset, timeline scrub, and cycle markers were
  exercised. The final output parsed as `{"ok": true}`.
- The walkthrough label, author byline, author section, and Explore links were
  present in the rendered page.
- Reduced-motion behaviour and contrast were rechecked.

**Known issues:**

- The walkthrough remains an authored simulation; it does not call a model.
- The benchmark remains a small exploratory CPU experiment with one model and
  five tasks.
- Public deployment, the final canonical URL, and a social preview image remain
  outside this repository until a host and image are selected.

**Next phase:** Phase 6 — Motion graphic video explainer and copyable email.

---

## Phase 6 — Motion Graphic Video Explainer and Copyable Email

### Goal

Replace the interactive constrained-decoding walkthrough with the supplied
motion graphic video and make the byline email address easy to copy without
opening a mail client.

### Acceptance Criteria

- [x] The supplied `tcd-explainer-final.mp4` is served from `public/`.
- [x] The interactive walkthrough is no longer rendered; playback controls,
  stepping controls, timelines, and interactive candidate states are removed.
- [x] The video section occupies the walkthrough's former position in the
  article and uses the `#explainer` anchor.
- [x] The video uses native controls, `playsInline`, and `preload="metadata"`;
  it does not autoplay.
- [x] The byline email address is plain selectable text with a copy button.
- [x] No `mailto:` link remains on the page.
- [x] Copying provides visible and screen-reader feedback.
- [x] The design remains monochrome, responsive, and keyboard accessible.

### Implementation

- Moved the 15 MB, 1920×1080, 3:33 MP4 to `public/tcd-explainer-final.mp4`.
- Added `src/components/explainer-video.tsx` with a dark editorial section,
  native video controls, a direct file link, and no autoplay.
- Added `src/components/article/copy-email.tsx`: plain selectable address,
  `Copy` button using the Clipboard API with a legacy fallback, two-second
  confirmation, and an `aria-live` announcement.
- Replaced the byline `mailto:` anchor with the copy component.
- Removed the interactive walkthrough components, sequence data, and associated
  CSS keyframes/rules.
- Updated `README.md` to describe the motion graphic video and copyable email.

### Files

- `public/tcd-explainer-final.mp4`
- `src/components/explainer-video.tsx`
- `src/components/article/copy-email.tsx`
- `src/app/page.tsx`
- `src/components/article/article-header.tsx`
- `src/lib/site.ts`
- `src/app/globals.css`
- `README.md`
- `plan.md`
- Removed:
  - `src/components/walkthrough.tsx`
  - `src/components/walkthrough/`
  - `src/content/walkthrough.ts`

### Verification

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; homepage remains statically prerendered.
- Browser checks at 1440, 820, 390, and 320 pixels found no horizontal
  overflow, console errors, or page errors.
- Video metadata loaded as 1920×1080, duration 213.376 seconds, H.264/AAC;
  `readyState` reached 4, playback advanced, and no media error occurred.
- Copy action placed `abdulrahmon11052008@gmail.com` on the clipboard, changed
  the button to `Copied`, announced `Email address copied`, and reset to `Copy`.
- Confirmed zero `mailto:` links and zero interactive walkthrough buttons or
  range inputs.

### Known Issues

- The supplied video is 15 MB and has no separate WebVTT captions track.
- The benchmark remains a small exploratory CPU experiment with one model and
  five tasks.
- Public deployment, the final canonical URL, and a social preview image remain
  outside this repository until a host and image are selected.

**Next phase:** None. The planned phases are complete.

---

# 7. Workflow

### Before implementation

1. Read this plan.
2. Inspect the current repository.
3. Identify the active phase.
4. Confirm the phase's acceptance criteria.
5. Do not assume later phases are in scope.

### During implementation

1. Work only on the requested phase.
2. Do not silently expand scope.
3. Preserve the monochrome editorial direction.
4. Keep content, presentation, and interaction logic separate.
5. Verify behaviour rather than assuming it works.
6. If a requirement is ambiguous, surface the uncertainty before making a major architectural assumption.

### After implementation

1. Summarize what was implemented.
2. List files created, modified, and removed.
3. Explain important decisions.
4. Report lint, typecheck, build, and browser results.
5. List known issues and unfinished work.
6. Update this `plan.md`:
   - Mark the phase complete only when its acceptance criteria are satisfied.
   - Record a short completion summary.
   - Note relevant decisions and outstanding issues.
   - Identify the next phase.
7. Suggest one concise conventional commit message.

### Commit messages

Use conventional commit style, for example:

```text
feat: establish TCD website foundation
feat: redirect site to monochrome article format
feat: add constrained decoding walkthrough
```
