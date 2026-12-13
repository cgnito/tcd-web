import type {
  WalkthroughCandidate,
  WalkthroughPhase,
  WalkthroughStep,
} from "@/content/walkthrough";

type WalkthroughCandidatesProps = {
  step: WalkthroughStep;
};

type Reveal = {
  validity: boolean;
  mask: boolean;
  probability: boolean;
  selection: boolean;
};

const phaseOrder: WalkthroughPhase[] = [
  "task",
  "predict",
  "check",
  "mask",
  "probability",
  "select",
  "advance",
  "complete",
];

const stageLabels: Record<WalkthroughPhase, string> = {
  task: "awaiting logits",
  predict: "raw logits",
  check: "validity check",
  mask: "after masking",
  probability: "softmax",
  select: "selection",
  advance: "state advanced",
  complete: "constraint complete",
};

function getReveal(phase: WalkthroughPhase): Reveal {
  const rank = phaseOrder.indexOf(phase);

  return {
    validity: rank >= 2,
    mask: rank >= 3,
    probability: rank >= 4,
    selection: rank >= 5 && rank <= 6,
  };
}

function formatLogit(value: number) {
  return Number.isFinite(value) ? value.toFixed(2) : "−∞";
}

function formatProbability(value: number) {
  return value === 0 ? "0.00" : value.toFixed(2);
}

function getStatus(
  candidate: WalkthroughCandidate,
  step: WalkthroughStep,
  reveal: Reveal,
) {
  if (candidate.token === step.selectedToken) {
    return step.phase === "advance" ? "consumed" : "selected";
  }

  if (!candidate.valid) {
    return step.phase === "check" ? "invalid" : "masked";
  }

  return reveal.selection ? "allowed" : "valid";
}

function getBarClasses(isSelected: boolean) {
  return {
    track: isSelected ? "bg-graphite/15" : "bg-white/15",
    fill: isSelected ? "bg-graphite" : "bg-paper",
  };
}

export function WalkthroughCandidates({ step }: WalkthroughCandidatesProps) {
  const reveal = getReveal(step.phase);

  if (step.phase === "complete") {
    return (
      <div className="mt-4 border border-white/10 bg-black/25 p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
          No further token decisions
        </p>
        <p className="mt-3 text-sm leading-relaxed text-white/70">
          The final token completed the constraint, so there is no next
          candidate set. The loop stops on completion rather than waiting for
          EOS.
        </p>
      </div>
    );
  }

  if (step.candidates.length === 0) {
    return (
      <div className="mt-4 border border-white/10 bg-black/25 p-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
          Awaiting prediction
        </p>
        <p className="mt-3 text-sm leading-relaxed text-white/70">
          Candidate tokens will appear when the first generation step begins.
          The prompt and schema are already fixed.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="mt-4 divide-y divide-white/10 border border-white/10 sm:hidden">
        {step.candidates.map((candidate) => {
          const isSelected = candidate.token === step.selectedToken;
          const showStatus = reveal.validity || isSelected;
          const labelTone = isSelected ? "text-graphite/70" : "text-white/55";
          const bar = getBarClasses(isSelected);

          return (
            <div
              key={candidate.token}
              className={`p-3 transition-colors duration-300 ${
                isSelected
                  ? "bg-paper text-graphite"
                  : reveal.validity && !candidate.valid
                    ? "text-white/60"
                    : "text-paper"
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="whitespace-pre font-mono text-xs">
                  {candidate.token}
                </span>
                {showStatus ? (
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em]">
                    {getStatus(candidate, step, reveal)}
                  </span>
                ) : (
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
                    raw
                  </span>
                )}
              </div>
              <div
                className={`mt-3 grid gap-3 font-mono text-[10px] ${
                  reveal.probability
                    ? "grid-cols-3"
                    : reveal.mask
                      ? "grid-cols-2"
                      : "grid-cols-1"
                }`}
              >
                <div>
                  <span
                    className={`block text-[8px] uppercase tracking-[0.12em] ${labelTone}`}
                  >
                    Logit
                  </span>
                  {formatLogit(candidate.logit)}
                </div>
                {reveal.mask ? (
                  <div>
                    <span
                      className={`block text-[8px] uppercase tracking-[0.12em] ${labelTone}`}
                    >
                      After mask
                    </span>
                    <span
                      className={
                        candidate.valid
                          ? undefined
                          : "line-through decoration-white/40"
                      }
                    >
                      {formatLogit(candidate.maskedLogit)}
                    </span>
                  </div>
                ) : null}
                {reveal.probability ? (
                  <div className="text-right">
                    <span
                      className={`block text-[8px] uppercase tracking-[0.12em] ${labelTone}`}
                    >
                      p
                    </span>
                    {formatProbability(candidate.probability)}
                  </div>
                ) : null}
              </div>
              {reveal.probability ? (
                <div
                  aria-hidden="true"
                  className={`mt-2 h-1 w-full overflow-hidden ${bar.track}`}
                >
                  <span
                    className={`block h-full transition-[width] duration-700 ease-out ${bar.fill}`}
                    style={{ width: `${candidate.probability * 100}%` }}
                  />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="mt-4 hidden overflow-x-auto border border-white/10 sm:block">
        <table className="w-full min-w-[410px] border-collapse text-left">
          <caption className="sr-only">
            Illustrative next-token candidates for cycle {step.cycleIndex},{" "}
            {step.title.toLowerCase()}
          </caption>
          <thead>
            <tr className="border-b border-white/10 font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
              <th className="px-3 py-2.5 font-normal" scope="col">
                Token
              </th>
              <th className="px-3 py-2.5 text-right font-normal" scope="col">
                Logit
              </th>
              {reveal.validity ? (
                <th className="px-3 py-2.5 font-normal" scope="col">
                  Status
                </th>
              ) : null}
              {reveal.mask ? (
                <th className="px-3 py-2.5 text-right font-normal" scope="col">
                  After mask
                </th>
              ) : null}
              {reveal.probability ? (
                <th className="px-3 py-2.5 text-right font-normal" scope="col">
                  p
                </th>
              ) : null}
            </tr>
          </thead>
          <tbody className="font-mono text-[11px]">
            {step.candidates.map((candidate) => {
              const isSelected = candidate.token === step.selectedToken;
              const bar = getBarClasses(isSelected);

              return (
                <tr
                  key={candidate.token}
                  className={`border-b border-white/10 transition-colors duration-300 last:border-b-0 ${
                    isSelected
                      ? "bg-paper text-graphite"
                      : reveal.validity && !candidate.valid
                        ? "text-white/60"
                        : "text-paper"
                  }`}
                >
                  <td className="whitespace-pre px-3 py-2.5">
                    {candidate.token}
                  </td>
                  <td className="px-3 py-2.5 text-right">
                    {formatLogit(candidate.logit)}
                  </td>
                  {reveal.validity ? (
                    <td className="px-3 py-2.5 text-[9px] uppercase tracking-[0.12em]">
                      {getStatus(candidate, step, reveal)}
                    </td>
                  ) : null}
                  {reveal.mask ? (
                    <td
                      className={`px-3 py-2.5 text-right ${
                        candidate.valid
                          ? ""
                          : "line-through decoration-white/40"
                      }`}
                    >
                      {formatLogit(candidate.maskedLogit)}
                    </td>
                  ) : null}
                  {reveal.probability ? (
                    <td className="px-3 py-2.5">
                      <div className="flex items-center justify-end gap-2">
                        <span>{formatProbability(candidate.probability)}</span>
                        <span
                          aria-hidden="true"
                          className={`hidden h-1 w-14 overflow-hidden lg:block ${bar.track}`}
                        >
                          <span
                            className={`block h-full transition-[width] duration-700 ease-out ${bar.fill}`}
                            style={{ width: `${candidate.probability * 100}%` }}
                          />
                        </span>
                      </div>
                    </td>
                  ) : null}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-3 font-mono text-[9px] leading-relaxed text-white/55">
        Illustrative candidate subset. Decoded text preserves leading spaces. A
        masked logit is shown as −∞.
      </p>
    </>
  );
}

export function getWalkthroughStageLabel(phase: WalkthroughPhase) {
  return stageLabels[phase];
}
