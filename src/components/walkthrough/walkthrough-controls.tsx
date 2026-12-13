import { walkthroughSteps } from "@/content/walkthrough";

type WalkthroughControlsProps = {
  stepIndex: number;
  isPlaying: boolean;
  onTogglePlayback: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onReset: () => void;
};

type WalkthroughTimelineProps = {
  stepIndex: number;
  onSelectStep: (index: number) => void;
};

const lastIndex = walkthroughSteps.length - 1;

const controlClass =
  "inline-flex min-h-9 items-center justify-center border border-white/25 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/70 transition-colors hover:border-white/60 hover:text-paper focus-visible:outline-paper disabled:cursor-not-allowed disabled:border-white/10 disabled:text-white/25 disabled:hover:border-white/10 disabled:hover:text-white/25";

export function WalkthroughControls({
  stepIndex,
  isPlaying,
  onTogglePlayback,
  onPrevious,
  onNext,
  onReset,
}: WalkthroughControlsProps) {
  const currentStep = walkthroughSteps[stepIndex];
  const progress = ((stepIndex + 1) / walkthroughSteps.length) * 100;

  return (
    <div className="flex flex-col gap-4 border-b border-white/15 px-4 py-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onTogglePlayback}
          aria-controls="walkthrough-stage"
          className="inline-flex min-h-9 items-center justify-center border border-paper bg-paper px-4 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-graphite transition-colors hover:bg-white/90 focus-visible:outline-paper"
        >
          {isPlaying ? "Pause" : stepIndex === lastIndex ? "Replay" : "Play"}
        </button>
        <button
          type="button"
          onClick={onPrevious}
          disabled={stepIndex === 0}
          aria-controls="walkthrough-stage"
          className={controlClass}
        >
          Previous
        </button>
        <button
          type="button"
          onClick={onNext}
          disabled={stepIndex === lastIndex}
          aria-controls="walkthrough-stage"
          className={controlClass}
        >
          Next
        </button>
        <button
          type="button"
          onClick={onReset}
          aria-controls="walkthrough-stage"
          className={controlClass}
        >
          Reset
        </button>
      </div>

      <div className="flex items-center gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
          Step {currentStep.number} / {walkthroughSteps.length}
        </p>
        <div aria-hidden="true" className="h-px w-20 bg-white/15 sm:w-28">
          <div className="h-px bg-paper" style={{ width: `${progress}%` }} />
        </div>
      </div>
    </div>
  );
}

export function WalkthroughTimeline({
  stepIndex,
  onSelectStep,
}: WalkthroughTimelineProps) {
  return (
    <div className="border-t border-white/15 px-4 py-5 sm:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="eyebrow text-white/60">Sequence</p>
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
          Jump to any step
        </p>
      </div>
      <ol className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
        {walkthroughSteps.map((step, index) => {
          const isCurrent = index === stepIndex;
          const isComplete = index < stepIndex;

          return (
            <li key={step.id}>
              <button
                type="button"
                onClick={() => onSelectStep(index)}
                aria-current={isCurrent ? "step" : undefined}
                aria-label={`Go to step ${index + 1}: ${step.title}`}
                className={`flex min-h-20 w-full flex-col items-start border px-2 py-2 text-left transition-colors focus-visible:outline-paper ${
                  isCurrent
                    ? "border-paper bg-paper text-graphite"
                    : isComplete
                      ? "border-white/35 text-white/70 hover:border-white/60 hover:text-paper"
                      : "border-white/15 text-white/55 hover:border-white/40 hover:text-white/75"
                }`}
              >
                <span className="font-mono text-[9px] tracking-[0.12em]">
                  {step.number}
                </span>
                <span className="mt-2 text-xs leading-snug">{step.title}</span>
                {isCurrent ? (
                  <span className="mt-auto pt-2 font-mono text-[8px] uppercase tracking-[0.12em] text-graphite/70">
                    Current
                  </span>
                ) : null}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
