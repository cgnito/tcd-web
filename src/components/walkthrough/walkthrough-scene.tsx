import {
  getWalkthroughStageLabel,
  WalkthroughCandidates,
} from "@/components/walkthrough/walkthrough-candidates";
import {
  walkthroughCycles,
  walkthroughPrompt,
  walkthroughSchema,
  type WalkthroughStep,
} from "@/content/walkthrough";

type WalkthroughSceneProps = {
  step: WalkthroughStep;
};

function getSceneLabel(step: WalkthroughStep) {
  if (step.phase === "task") {
    return "Before the first token";
  }

  if (step.phase === "complete") {
    return "constraint_complete";
  }

  return `Cycle ${step.cycleIndex} / ${walkthroughCycles.length} · ${step.title}`;
}

function getSelectedToken(step: WalkthroughStep) {
  if (step.phase === "complete") {
    return "constraint complete";
  }

  if (!step.selectedToken) {
    return "pending";
  }

  return JSON.stringify(step.selectedToken);
}

export function WalkthroughScene({ step }: WalkthroughSceneProps) {
  const isComplete = step.phase === "complete";
  const lastTokenIndex = step.tokens.length - 1;
  const showSelectedToken =
    step.phase === "select" || step.phase === "advance";

  return (
    <div id="walkthrough-stage">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 px-4 py-3 sm:px-5">
        <p className="eyebrow text-white/60">Generation state</p>
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
          {getSceneLabel(step)}
        </p>
      </div>

      <div className="grid grid-cols-1 divide-y divide-white/15 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.25fr)_minmax(0,0.9fr)] lg:divide-x lg:divide-y-0">
        <div className="min-w-0 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow text-white/60">01 / Input + output</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
              prompt + schema
            </span>
          </div>

          <div className="mt-4 border border-white/10 bg-black/25 p-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/55">
              Prompt
            </p>
            <p className="mt-2 font-mono text-xs leading-relaxed text-white/80">
              {walkthroughPrompt}
            </p>
          </div>

          <div className="mt-3 border border-white/10 bg-black/25 p-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/55">
              Schema
            </p>
            <pre
              className="mt-2 overflow-x-auto font-mono text-[10.5px] leading-relaxed text-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-paper"
              tabIndex={0}
              role="group"
              aria-label="Example JSON schema"
            >
              {walkthroughSchema}
            </pre>
          </div>

          <div className="mt-3 border border-white/10 bg-black/25 p-3">
            <div className="flex items-center justify-between gap-3">
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/55">
                Generated output
              </p>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
                {isComplete ? "complete" : "partial"}
              </span>
            </div>
            <p className="mt-2 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-white">
              {step.tokens.length > 0 ? (
                step.tokens.map((token, index) => {
                  const isLast = index === lastTokenIndex;
                  const isNew = isLast && step.phase === "select";

                  return (
                    <span
                      key={`${index}-${token}`}
                      className={`${isNew ? "walkthrough-token-in" : ""} ${
                        isLast && showSelectedToken
                          ? "bg-white/10 px-0.5"
                          : ""
                      }`}
                    >
                      {token}
                    </span>
                  );
                })
              ) : (
                <span className="text-white/55">[empty]</span>
              )}
              {isComplete ? null : (
                <span
                  aria-hidden="true"
                  className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-paper/70"
                />
              )}
            </p>
          </div>
        </div>

        <div className="min-w-0 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow text-white/60">02 / Candidates</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
              {getWalkthroughStageLabel(step.phase)}
            </span>
          </div>

          <WalkthroughCandidates step={step} />
        </div>

        <div className="min-w-0 p-4 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <p className="eyebrow text-white/60">03 / Constraint state</p>
            <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
              {step.phase === "task"
                ? "not started"
                : step.phase === "complete"
                  ? "complete"
                  : step.cyclePhaseIndex <= 4
                    ? "query"
                    : step.cyclePhaseIndex === 5
                      ? "selected"
                      : "committed"}
            </span>
          </div>

          <dl className="mt-4 divide-y divide-white/10 border-y border-white/10">
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
                Context
              </dt>
              <dd
                key={`context-${step.constraint.context}`}
                className="walkthrough-fade text-right font-mono text-[11px] text-white/80"
              >
                {step.constraint.context}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
                Expecting
              </dt>
              <dd
                key={`expecting-${step.constraint.expecting}`}
                className="walkthrough-fade text-right font-mono text-[11px] text-white/80"
              >
                {step.constraint.expecting}
              </dd>
            </div>
            <div className="flex items-baseline justify-between gap-4 py-3">
              <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
                Required left
              </dt>
              <dd
                key={`required-${step.constraint.requiredRemaining.join("-")}`}
                className="walkthrough-fade text-right font-mono text-[11px] text-white/80"
              >
                {step.constraint.requiredRemaining.length > 0
                  ? step.constraint.requiredRemaining.join(", ")
                  : "none"}
              </dd>
            </div>
          </dl>

          <p
            key={`note-${step.id}`}
            className="walkthrough-fade mt-4 text-xs leading-relaxed text-white/65"
          >
            {step.constraint.note}
          </p>

          <div className="mt-5 border border-white/10 p-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/55">
              Selected token
            </p>
            <p className="mt-2 whitespace-pre font-mono text-xs text-white/55">
              {getSelectedToken(step)}
            </p>
          </div>

          <div className="mt-3 border border-white/10 p-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/55">
              Stopping rule
            </p>
            <p
              key={`stop-${isComplete ? "complete" : "running"}`}
              className="walkthrough-fade mt-2 text-xs leading-relaxed text-white/65"
            >
              {isComplete
                ? "constraint.is_complete() is true. The constrained loop stops immediately, without waiting for EOS."
                : "The constraint is not complete. Generation can still stop early at max_tokens, leaving a truncated output."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
