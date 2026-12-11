import { Container } from "@/components/ui/container";
import { walkthroughPreview, walkthroughSteps } from "@/content/walkthrough";

export function Walkthrough() {
  const currentStep = walkthroughSteps[walkthroughPreview.stepIndex];

  return (
    <section
      id="walkthrough"
      aria-labelledby="walkthrough-heading"
      className="scroll-mt-20 border-y border-ink/15 bg-graphite text-paper"
    >
      <Container className="py-14 sm:py-18 lg:py-20">
        <div className="flex flex-col gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow text-white/60">Interactive walkthrough</p>
              <span className="border border-white/25 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/60">
                Preview · Phase 2
              </span>
            </div>
            <h2
              id="walkthrough-heading"
              className="mt-5 max-w-[760px] text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl lg:text-5xl"
            >
              Watch a JSON object take shape, one token at a time.
            </h2>
          </div>
          <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
            {currentStep.number} / {walkthroughSteps.length} · {currentStep.title}
          </p>
        </div>

        <p className="mt-6 max-w-[760px] text-sm leading-relaxed text-white/60 sm:text-base">
          The full playable walkthrough is the focus of Phase 2. This preview
          shows one designed state from that sequence: the moment the constraint
          removes candidates that cannot be consumed by the current parser state.
        </p>

        <div className="mt-10 border border-white/15">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-4 py-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
              Illustrative simulation
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/50">
              Step {currentStep.number} · {currentStep.title}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="grid grid-cols-8 gap-1 border-b border-white/15 px-4 py-3"
          >
            {walkthroughSteps.map((step, index) => (
              <span
                key={step.number}
                className={`h-0.5 ${
                  index <= walkthroughPreview.stepIndex
                    ? "bg-paper"
                    : "bg-white/15"
                }`}
              />
            ))}
          </div>

          <div className="grid grid-cols-1 divide-y divide-white/15 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.25fr)_minmax(0,0.9fr)] lg:divide-x lg:divide-y-0">
            <div className="min-w-0 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow text-white/60">01 / Task</p>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/60">
                  prompt + schema
                </span>
              </div>

              <div className="mt-4 border border-white/10 bg-black/25 p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
                  Prompt
                </p>
                <p className="mt-2 font-mono text-xs leading-relaxed text-white/75">
                  {walkthroughPreview.prompt}
                </p>
              </div>

              <div className="mt-3 border border-white/10 bg-black/25 p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
                  Schema
                </p>
                <pre className="mt-2 overflow-x-auto font-mono text-[10.5px] leading-relaxed text-white/65">
                  {walkthroughPreview.schema}
                </pre>
              </div>

              <div className="mt-3 border border-white/10 bg-black/25 p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
                  Generated output
                </p>
                <p className="mt-2 break-words font-mono text-xs leading-relaxed text-white">
                  {walkthroughPreview.output}
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-paper/70"
                  />
                </p>
              </div>
            </div>

            <div className="min-w-0 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow text-white/60">02 / Candidates</p>
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/60">
                  illustrative
                </span>
              </div>

              <div className="mt-4 divide-y divide-white/10 border border-white/10 sm:hidden">
                {walkthroughPreview.candidates.map((candidate) => (
                  <div
                    key={candidate.token}
                    className={`p-3 ${
                      candidate.valid ? "text-paper" : "text-white/50"
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="font-mono text-xs">{candidate.token}</span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.12em]">
                        {candidate.valid ? "allowed" : "masked"}
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2 font-mono text-[10px]">
                      <div>
                        <span className="block text-[8px] uppercase tracking-[0.12em] text-white/50">
                          Logit
                        </span>
                        {candidate.logit}
                      </div>
                      <div>
                        <span className="block text-[8px] uppercase tracking-[0.12em] text-white/50">
                          After mask
                        </span>
                        {candidate.afterMask}
                      </div>
                      <div className="text-right">
                        <span className="block text-[8px] uppercase tracking-[0.12em] text-white/50">
                          p
                        </span>
                        {candidate.probability}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 hidden overflow-x-auto border border-white/10 sm:block">
                <table className="w-full min-w-[390px] border-collapse text-left">
                  <thead>
                    <tr className="border-b border-white/10 font-mono text-[9px] uppercase tracking-[0.12em] text-white/50">
                      <th className="px-3 py-2.5 font-normal" scope="col">
                        Token
                      </th>
                      <th className="px-3 py-2.5 text-right font-normal" scope="col">
                        Logit
                      </th>
                      <th className="px-3 py-2.5 font-normal" scope="col">
                        Status
                      </th>
                      <th className="px-3 py-2.5 text-right font-normal" scope="col">
                        After mask
                      </th>
                      <th className="px-3 py-2.5 text-right font-normal" scope="col">
                        p
                      </th>
                    </tr>
                  </thead>
                  <tbody className="font-mono text-[11px]">
                    {walkthroughPreview.candidates.map((candidate) => (
                      <tr
                        key={candidate.token}
                        className={`border-b border-white/10 last:border-b-0 ${
                          candidate.valid ? "text-paper" : "text-white/50"
                        }`}
                      >
                        <td className="px-3 py-2.5">{candidate.token}</td>
                        <td className="px-3 py-2.5 text-right">
                          {candidate.logit}
                        </td>
                        <td className="px-3 py-2.5 text-[9px] uppercase tracking-[0.12em]">
                          {candidate.valid ? "allowed" : "masked"}
                        </td>
                        <td className="px-3 py-2.5 text-right">
                          {candidate.afterMask}
                        </td>
                        <td className="px-3 py-2.5 text-right">
                          {candidate.probability}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-3 font-mono text-[9px] leading-relaxed text-white/50">
                {walkthroughPreview.note}
              </p>
            </div>

            <div className="min-w-0 p-4 sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <p className="eyebrow text-white/60">03 / Constraint state</p>
              </div>

              <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/50">
                    Context
                  </dt>
                  <dd className="text-right font-mono text-[11px] text-white/75">
                    {walkthroughPreview.state.context}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/50">
                    Expecting
                  </dt>
                  <dd className="text-right font-mono text-[11px] text-white/75">
                    {walkthroughPreview.state.expecting}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/50">
                    Required left
                  </dt>
                  <dd className="text-right font-mono text-[11px] text-white/75">
                    {walkthroughPreview.state.requiredRemaining.join(", ")}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-white/60">
                {walkthroughPreview.state.note}
              </p>

              <div className="mt-5 border border-white/10 p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
                  Next selection
                </p>
                <p className="mt-2 font-mono text-xs text-white/50">pending</p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/15 px-4 py-5 sm:px-6">
            <p className="eyebrow text-white/60">What is happening</p>
            <p className="mt-2 max-w-[900px] text-sm leading-relaxed text-white/65">
              The model has scored the next token. The constraint reads the
              current parser state and marks <code className="font-mono text-paper">&quot;age&quot;</code> and{" "}
              <code className="font-mono text-paper">&quot;is_student&quot;</code> as valid. The invalid
              logits become -∞; the valid logits stay at 2.80 and 1.90. After
              softmax, only the valid tokens have nonzero probability.
            </p>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-white/50">
              Illustrative logits and probabilities. Not model output.
            </p>
          </div>

          <div className="grid gap-6 border-t border-white/15 px-4 py-5 sm:px-6 lg:grid-cols-[1fr_auto] lg:items-end">
            <div>
              <p className="eyebrow text-white/60">Coming in Phase 2</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.1em] text-white/60">
                <span>Play / pause</span>
                <span>Previous / next</span>
                <span>Reset</span>
                <span>Timeline scrub</span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-white/60">
                These controls are planned. Nothing in this preview is playable.
              </p>
            </div>
            <a
              href="#where-the-constraint-fits"
              className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-paper"
            >
              Read the mechanics
              <span
                aria-hidden="true"
                className="text-sm transition-transform group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </a>
          </div>
        </div>

        <div className="mt-8">
          <p className="eyebrow text-white/60">Storyboard</p>
          <ol className="mt-4 grid grid-cols-2 gap-x-5 gap-y-5 sm:grid-cols-4 lg:grid-cols-8">
            {walkthroughSteps.map((step, index) => (
              <li
                key={step.number}
                className={`border-t pt-3 ${
                  index === walkthroughPreview.stepIndex
                    ? "border-paper text-paper"
                    : "border-white/15 text-white/50"
                }`}
              >
                <p className="font-mono text-[9px] tracking-[0.12em]">
                  {step.number}
                </p>
                <p className="mt-2 text-xs leading-snug">{step.title}</p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
