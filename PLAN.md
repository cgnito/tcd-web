# TCD Web — Project Plan

## 1. Project Overview

**Project:** TCD — Understanding Constrained Decoding  
**Repository:** `tcd-web`  
**Related project:** [cgnito/tcd](https://github.com/cgnito/tcd)

### Goal

Build an interactive educational website that helps developers understand constrained decoding, why it matters, and how TCD implements it.

The website should combine the qualities of a technical article, an interactive learning experience, and a project showcase.

It should not feel like a generic AI SaaS landing page. It should feel like a carefully designed technical publication where readers can explore concepts visually and interact with the underlying ideas.

### Core message

> Understand why constrained decoding matters, then interactively explore how TCD controls the tokens a language model can generate.

### Target audience

- Developers working with language models.
- People interested in structured generation and AI infrastructure.
- Students learning about tokenization, decoding, automata, and JSON parsing.
- Developers who want to understand how constrained decoding works underneath.

### Main objectives

1. Explain the problem with relying on prompting alone for structured outputs.
2. Introduce constrained decoding using clear, accessible explanations.
3. Let visitors interact with a step-by-step demonstration of token-level constraints.
4. Explain the actual engineering behind TCD.
5. Present the project's implementation, experiments, limitations, and lessons learned.
6. Direct interested visitors to the TCD GitHub repository and supporting resources.

---

## 2. Product and Technical Principles

These principles apply throughout development.

### Educational first

Every section should teach something. Avoid filler sections, generic marketing copy, and decorative components that do not contribute to understanding.

### Interactive, not merely animated

The main demonstration should let visitors control the learning experience. They should be able to move forward, go backwards, pause, resume, and reset.

Animations should communicate state changes, not exist only for decoration.

### Technically accurate

All explanations must reflect how constrained decoding and TCD actually work.

Important facts:

- A language model produces logits over its vocabulary at each generation step.
- TCD evaluates the current constraint state to determine valid token IDs.
- Invalid token logits are set to negative infinity (`-inf`).
- Valid token logits remain unchanged.
- Softmax is applied, followed by token selection.
- The selected token is appended to the output and the constraint state is updated.
- The process repeats for subsequent generation steps.

TCD supports regex constraints and a subset of JSON Schema.

Its regex implementation uses finite automata (NFA to DFA). Its JSON Schema implementation uses an incremental JSON parser.

Do not imply that TCD changes the model's vocabulary. It restricts which existing vocabulary tokens can be selected at each generation step.

Do not imply that local prefix validity guarantees a complete valid output. TCD does not currently provide general lookahead or backtracking guarantees.

### Honest demonstrations

The main interactive demonstration should use deterministic illustrative data, not pretend to execute a real language model in the browser.

- Clearly label illustrative logits and probabilities.
- Do not present invented numbers as actual benchmark or model measurements.
- Keep the demonstration internally consistent: the generated output, valid candidates, constraint state, and token choices must agree.
- Explain when a simplification is being used.

### Keep the scope controlled

Do not build all phases at once.

Implement only the phase requested. Do not prematurely add a live LLM playground, authentication, database, backend, analytics, or unrelated features.

---

## 3. Design Direction

### Visual identity

The site should feel like an editorial engineering notebook combined with a modern interactive technical publication.

Avoid:
- Generic AI landing-page templates.
- Excessive gradients and glowing effects.
- Random floating cards and decorative blobs.
- Overly rounded SaaS-style components everywhere.
- Animations that make reading difficult.

Prefer:
- Clear typography and strong visual hierarchy.
- Generous whitespace.
- Thin borders and subtle grid details.
- Technical diagrams and carefully designed interactive panels.
- Small, meaningful animations.
- Consistent spacing and component styles.

### Initial colour palette

Use this palette as the starting design system:

| Role | Colour | Hex |
|---|---|---|
| Paper | Warm off-white | `#F5F2EA` |
| Ink | Deep blue-black | `#182630` |
| Teal | Muted teal | `#3D8F83` |
| Coral | Soft coral | `#E58B70` |
| Amber | Warm amber | `#E7C875` |

Usage:
- Paper: primary page background.
- Ink: text, headings, and dark technical panels.
- Teal: valid tokens, active states, and successful transitions.
- Coral: rejected tokens, invalid choices, and warnings.
- Amber: highlights and important concepts.

The palette may be refined during the design phase, but changes must be intentional and documented.

### Typography

Use:
- A clean, readable sans-serif for body text and headings.
- A monospace typeface for code, tokens, technical labels, and generated output.

Typography should be expressive without sacrificing readability.

### Responsive design

The site must work on desktop, tablet, and mobile.

The interactive simulator must remain usable on narrow screens. Do not simply shrink a complicated desktop layout until it becomes unreadable.

---

## 4. Technical Foundation

### Initial stack

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- React components for interactive experiences

Use the current stable, compatible versions during setup.

### Engineering guidelines

- Use reusable components where they improve consistency.
- Keep content, presentation, and interactive logic reasonably separated.
- Use semantic HTML and accessible controls.
- Prefer lightweight dependencies.
- Do not install animation, UI, or icon libraries without a clear reason.
- Avoid unnecessary abstractions.
- Keep the project easy to understand and maintain.

### Project structure

The structure can evolve as implementation requires, but should remain organized.

A reasonable starting point:

```text
tcd-web/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── content/
│   └── lib/
├── plan.md
├── package.json
└── ...
```

Do not create empty directories or abstractions just to fill out this example.

---

# 5. Development Roadmap

Phases must be completed in order. Each phase should have a clear deliverable and acceptance criteria.

## Phase 1 — Project Setup and Design Foundation

**Status:** Completed

### Objectives

Initialize the project and establish the visual foundation of the website.

### Tasks

- [x] Initialize Next.js with App Router and TypeScript.
- [x] Configure Tailwind CSS.
- [x] Establish a clean and understandable project structure.
- [x] Set up global fonts, colours, spacing, and reusable design tokens.
- [x] Establish basic reusable layout components where appropriate.
- [x] Build the responsive page shell.
- [x] Build the navigation/header.
- [x] Create the initial hero section.
- [x] Establish the site's editorial visual identity.
- [x] Add a clear link to the TCD GitHub repository.
- [x] Ensure the application runs without errors.

### Hero direction

The hero should immediately communicate:

- What TCD is.
- What constrained decoding means at a high level.
- Why a visitor should explore the page.

It should have a strong visual composition, not just a heading, paragraph, and two generic buttons.

A possible headline direction:

**"Making language models follow the rules."**

Supporting text should introduce constrained decoding without assuming the visitor already understands it.

The hero may include a small visual preview of tokens being accepted and rejected, but do not build the full interactive simulator in this phase.

### Acceptance criteria

- The application starts and builds successfully.
- The design works on desktop and mobile.
- The colour and typography system is consistent.
- The hero communicates the project's purpose.
- The page feels intentionally designed rather than like a starter template.
- No later-phase features have been prematurely implemented.

### Deliverable

A polished, responsive website foundation with a completed hero section.

### Completion record

**Completed:** 11 December 2026

**What was implemented:**

- Initialized Next.js 16.5.1 with App Router, React 19.3.1, TypeScript 5, and Tailwind CSS 4.3.3.
- Defined global design tokens for the paper, ink, teal, coral, and amber palette, plus typography, radii, focus styles, and reduced-motion behaviour.
- Built a responsive page shell with a sticky masthead, editorial footer, and reusable container and button components.
- Built the initial homepage with an asymmetric hero, concise explanation of constrained decoding, primary and GitHub calls to action, a concept overview, and an illustrative token-filter panel.
- Added a custom TCD favicon and basic page metadata.
- Added accessible mobile navigation with an empty-state-free anchor strategy: Learn points to the on-page concept overview and Interactive points to the illustrative token preview.
- Removed the default Next.js starter assets and placeholder content.

**Important design and technical decisions:**

- Typography uses Bricolage Grotesque for display text, IBM Plex Sans for body copy, and IBM Plex Mono for labels, tokens, and code. This pairing gives the site a technical-publication character instead of a generic SaaS look.
- The specified palette is exposed as Tailwind theme tokens. Derived tints use opacity modifiers rather than introducing undocumented colours.
- The visual language combines warm paper, a faint blueprint grid, thin hairline borders, 2px radii, and a dark ink technical panel. Gradients are limited to the typographic highlight and the non-decorative grid mask.
- Navigation uses existing on-page anchors rather than creating empty routes. The GitHub link points explicitly to `https://github.com/cgnito/tcd`.
- The hero token panel is explicitly labelled as an illustrative preview. Its logits are deterministic sample values and whitespace tokens are omitted; it is not presented as a live model or as the Phase 3 simulator.
- No UI, icon, or animation libraries were added. The mobile menu icon and decorative arrows are inline SVG or text.
- The mobile navigation is a small client component that supports Escape, focus return, and `aria-expanded`; the rest of the page remains server-rendered.

**Files created or modified:**

- `PLAN.md`, `README.md`, `package.json`, `package-lock.json`
- `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`, `next-env.d.ts`, `AGENTS.md`
- `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/app/icon.svg`
- `src/components/site-header.tsx`, `src/components/mobile-nav.tsx`, `src/components/site-footer.tsx`
- `src/components/hero.tsx`, `src/components/token-preview.tsx`, `src/components/concept-strip.tsx`
- `src/components/ui/container.tsx`, `src/components/ui/button-link.tsx`
- `src/content/home.ts`, `src/lib/site.ts`
- Removed the default `public/*.svg` assets and `src/app/favicon.ico`.

**Verification:**

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed. The homepage is prerendered as static content.
- Production server (`npx next start -p 3001`) returned HTTP 200.
- Browser checks at 1440, 820, 390, and 320px found no horizontal overflow and no console or page errors.
- The mobile menu opened, closed with Escape, and returned focus to its trigger.
- The page title, H1 accessible name, and all GitHub links were present. The Next.js development indicator was absent in the production check.
- `npm install` reports non-blocking peer dependency warnings because ESLint 10 is newer than some plugins' declared peer ranges. Linting still passes.

**Known issues and notes:**

- Learn and Interactive currently scroll to on-page sections; there are no separate content routes yet, as required for this phase.
- The full educational article, interactive simulator, automata visualisations, parser deep dive, benchmarks, and showcase remain intentionally unimplemented.
- The illustrative token panel is static by design. It is clearly labelled and must not be treated as the later interactive simulation.

**Next phase:** Phase 2 — Educational Article and Page Structure (not started).

---

## Phase 2 — Educational Article and Page Structure

**Status:** Not started

### Objectives

Build the main educational narrative that takes a visitor from the problem to the idea of constrained decoding.

### Content structure

#### 2.1 — The problem: structured outputs

Explain why applications often need predictable structured responses.

Introduce an example:

An application asks an LLM to generate a user profile represented as JSON.

Show a normal response that may contain:
- Invalid JSON.
- Missing fields.
- Incorrect types.
- Unexpected properties.
- Explanatory text around the JSON.

Explain why asking nicely through prompting does not guarantee compliance.

#### 2.2 — The conventional approach

Explain prompting followed by validation.

Show the basic flow:

```text
Prompt
  ↓
Model generates response
  ↓
Validate response
  ↓
Valid? ── Yes → Use response
  │
  No
  ↓
Retry or handle error
```

Explain that validation detects invalid output after generation. Retrying can help but does not guarantee success.

#### 2.3 — Introducing constrained decoding

Explain the central idea:

Instead of accepting any next token the model might generate, restrict the available choices according to a constraint.

Introduce the vocabulary, logits, valid token IDs, and token selection.

#### 2.4 — Where constraints intervene

Explain the generation pipeline and show where TCD operates:

```text
Prompt
  ↓
Language model
  ↓
Logits
  ↓
Constraint evaluation
  ↓
Mask invalid logits
  ↓
Select next token
  ↓
Update constraint state
  ↓
Repeat
```

### Requirements

- Use accessible language without sacrificing technical correctness.
- Include diagrams and code examples where they improve understanding.
- Introduce concepts before using advanced terminology.
- Keep paragraphs readable.
- Do not duplicate explanations unnecessarily.

### Acceptance criteria

- A visitor unfamiliar with constrained decoding can understand the problem.
- The article explains the difference between validation after generation and restricting token choices during generation.
- The generation pipeline is clearly illustrated.
- The content is responsive and readable.

### Deliverable

A complete educational article with diagrams and a clear narrative.

---

## Phase 3 — Interactive Constrained Decoding Walkthrough

**Status:** Not started

### Objectives

Build the central interactive experience of the website.

Visitors should be able to explore how constrained decoding works one generation step at a time.

### Demonstration approach

Use a deterministic, illustrative simulation.

Do not load a real language model in the browser.

Use a small vocabulary, predefined logits, and a predefined sequence of constraint states.

Clearly label the demonstration as illustrative.

### Example scenario

Use a simple JSON Schema for a user profile:

```json
{
  "type": "object",
  "properties": {
    "name": {"type": "string"},
    "age": {"type": "integer"},
    "is_student": {"type": "boolean"}
  },
  "required": ["name", "age", "is_student"],
  "additionalProperties": false
}
```

The simulated generation should produce:

```json
{
  "name": "Ada",
  "age": 21,
  "is_student": true
}
```

### Interactive layout

The experience should show:

1. The schema or constraint being applied.
2. The current generated output.
3. The current generation step.
4. Candidate tokens and their illustrative logits.
5. Which candidates are valid and invalid.
6. The effect of masking invalid logits.
7. The constraint state and its update.

### Controls

- Next step.
- Previous step.
- Play.
- Pause.
- Reset.

Controls must work correctly. Previous and reset must restore the correct earlier state, not merely change the displayed text.

### Visual behaviour

- Valid candidates should be visually distinct from invalid candidates.
- Invalid logits should visibly become `-inf`.
- The selected token should be added to the output.
- The constraint state should update after selection.
- Progress should be visible.
- Transitions should be smooth but not distracting.

### Technical correctness

The simulation must demonstrate:

```text
Model produces logits
        ↓
Constraint determines valid token IDs
        ↓
Invalid logits become -inf
        ↓
Softmax and token selection
        ↓
Append selected token
        ↓
Update constraint state
```

Do not set valid token logits to zero. They remain unchanged.

The simulation must not imply that a token is valid simply because it looks semantically reasonable. Its validity must agree with the simulated constraint state.

### Acceptance criteria

- Visitors can complete the demonstration without assistance.
- All controls work.
- The sequence is deterministic.
- Every displayed state is internally consistent.
- The experience works on mobile and desktop.
- The demonstration is clearly labelled as illustrative.

### Deliverable

A complete step-by-step interactive constrained-decoding simulator.

---

## Phase 4 — Technical Deep Dives

**Status:** Not started

### Objectives

Explain how the actual TCD implementation works internally.

Build separate visual explanations that connect to the concepts introduced in the article.

### 4.1 — Regex constraints and finite automata

Explain:

- What a regular expression represents.
- How regex can be converted into an NFA.
- How the NFA is converted into a DFA.
- How the current automaton state determines which characters can be consumed.
- How tokenizer tokens are checked against the automaton.

Include an interactive or animated automaton diagram if it genuinely improves understanding.

### 4.2 — JSON Schema constraints

Explain:

- What JSON Schema describes.
- Why validating only after generation is insufficient.
- How an incremental JSON parser tracks the current parsing state.
- How it handles objects, arrays, strings, numbers, and nested structures.
- How schema rules determine whether the next character or token can be accepted.

Show a simplified parser-state example.

### 4.3 — Tokenizer-aware token filtering

Explain why language models generate tokens rather than individual characters.

Show that:
- A token can represent one character.
- A token can represent multiple characters.
- Candidate tokens must be checked against the current constraint state.
- A token is accepted only if its decoded text can be consumed by the constraint.

Explain why this creates an interesting engineering challenge.

### 4.4 — Logit masking

Show how invalid token logits are masked using negative infinity.

Explain that softmax assigns zero probability to masked tokens, while valid logits retain their original scores.

### Acceptance criteria

- Every explanation is consistent with TCD's actual implementation.
- Diagrams are understandable and interactive where appropriate.
- Technical details are introduced progressively.
- The site distinguishes simplified conceptual explanations from actual implementation details.

### Deliverable

A collection of clear technical deep dives connected to the main article.

---

## Phase 5 — Benchmarks, Engineering Decisions, and Project Showcase

**Status:** Not started

### Objectives

Present the real implementation, experimental findings, lessons, and limitations.

### Sections

#### 5.1 — What TCD supports

Explain the current implementation:

- Regex constraints.
- A subset of JSON Schema.
- Token-level constrained generation.
- Integration with Hugging Face Transformers.

Link to the actual repository.

#### 5.2 — Benchmark results

Use the committed benchmark results and existing benchmarking documentation.

The experiment compared:
- Normal prompting followed by validation.
- Validation with retries.
- TCD constrained decoding.

Present the results honestly and explain the experimental setup.

Important context:

- The experiment used Qwen2.5-0.5B-Instruct.
- It ran on CPU.
- It used five tasks with five runs per task for each approach.
- Strict raw-output validation produced 19/25 schema-valid constrained outputs, compared with 7/25 for normal prompting and 10/25 for retries.
- Stripping Markdown fences changes the comparison substantially: normal prompting reached 23/25 and retries 24/25.
- TCD was slower in this experiment.
- Six constrained runs were truncated.
- This is a small exploratory experiment, not a general performance claim.

Do not omit the raw-output versus fence-stripped distinction.

Do not present the experiment as proof that TCD is universally better.

#### 5.3 — What I learned

Discuss the engineering lessons:
- Autoregressive generation and logits.
- Logit masking.
- Finite automata.
- Incremental JSON parsing.
- Tokenizer-aware constraint evaluation.
- The difference between locally valid prefixes and guaranteed completion.

#### 5.4 — Limitations and future work

Explain current limitations honestly.

Do not describe planned features as already implemented.

### Project links

Include:
- GitHub repository: https://github.com/cgnito/tcd
- Benchmark documentation: https://github.com/cgnito/tcd/blob/main/docs/benchmarking.md
- Benchmark results: https://github.com/cgnito/tcd/tree/main/benchmark/results
- The project article.
- Demo video, when available.

### Acceptance criteria

- Numbers match the actual committed benchmark records.
- Experimental limitations are visible.
- All project links work.
- The website distinguishes current features from future improvements.

### Deliverable

A complete engineering and project showcase.

---

## Phase 6 — Polish, Accessibility, and Deployment

**Status:** Not started

### Objectives

Prepare the website for public use.

### Tasks

- [ ] Review the entire experience from beginning to end.
- [ ] Improve responsive layouts.
- [ ] Check interactive controls on mobile.
- [ ] Add keyboard accessibility.
- [ ] Check semantic HTML and accessible labels.
- [ ] Respect reduced-motion preferences.
- [ ] Optimize images, fonts, and page loading.
- [ ] Add page metadata and social sharing metadata.
- [ ] Add favicon and appropriate site identity.
- [ ] Check links and navigation.
- [ ] Check browser console for errors.
- [ ] Run linting and production build.
- [ ] Deploy the site.
- [ ] Test the deployed version.

### Acceptance criteria

- No known blocking layout or interaction bugs.
- The site is responsive.
- The interactive walkthrough remains usable.
- Production build succeeds.
- All links and metadata are correct.
- The deployed website is publicly accessible.

### Deliverable

A polished, deployed educational website.

---

# 6. Phase Completion and Agent Workflow

This project is being developed one phase at a time using a coding agent.

The agent must follow these rules.

### Before implementation

1. Read this plan.
2. Inspect the current repository.
3. Identify the active phase.
4. Understand its objectives and acceptance criteria.
5. Do not assume later phases are part of the current task.

### During implementation

1. Work only on the requested phase.
2. Do not silently expand the scope.
3. Do not change completed work unnecessarily.
4. Keep code readable and maintainable.
5. Verify important behaviours rather than assuming they work.
6. If a requirement is unclear or a decision affects future architecture, explain the uncertainty before making a major assumption.

### After implementation

The agent must:

1. Summarize what was implemented.
2. List the files created or modified.
3. Explain important technical and design decisions.
4. Report tests, linting, and build results.
5. List known issues, limitations, and unfinished tasks.
6. Check the phase's acceptance criteria.
7. Update this `plan.md`:
   - Mark the phase as completed only when its acceptance criteria are satisfied.
   - Record a short completion summary.
   - Record any relevant decisions or outstanding issues.
   - Identify the next phase.
8. Suggest a concise conventional commit message.

### Commit messages

Suggest one commit message after every completed phase.

Use conventional commit style where appropriate, for example:

```text
feat: establish TCD website foundation
feat: add constrained decoding walkthrough
feat: explain TCD internals
```

Do not claim that a commit was created. The user will review and commit changes.

### Important

- Never mark a phase completed just because code was written.
- Do not mark a phase completed if its acceptance criteria are not met.
- Do not begin the next phase automatically.
- Wait for the user to review the result and provide the next instruction.
- Keep the plan accurate as the project evolves.

---

# 7. Current Project Status

| Phase | Status |
|---|---|
| Phase 1 — Project Setup and Design Foundation | Completed |
| Phase 2 — Educational Article and Page Structure | Not started |
| Phase 3 — Interactive Constrained Decoding Walkthrough | Not started |
| Phase 4 — Technical Deep Dives | Not started |
| Phase 5 — Benchmarks and Project Showcase | Not started |
| Phase 6 — Polish and Deployment | Not started |

**Current active phase:** None. Phase 1 is complete and awaiting review.

**Next action:** Review the Phase 1 result, then begin Phase 2 — Educational Article and Page Structure.
