import {
  getCycleForStep,
  walkthroughCycles,
  walkthroughSteps,
} from "@/content/walkthrough";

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
  "inline-flex min-h-9 items-center justify-center border border-white/25 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/70 transition-colors hover:border-white/60 hover:text-paper focus-visible:outline-paper disabled:cursor-not-allowed disabled:border-white/10 disabled:text-white/30 disabled:hover:border-white/10 disabled:hover:text-white/30";

function getFocusLabel(stepIndex: number) {
  const step = walkthroughSteps[stepIndex];

  if (step.phase === "task") {
    return "Setup";
  }

  if (step.phase === "complete") {
    return "Complete";
  }

  return `Cycle ${step.cycleIndex} / ${walkthroughCycles.length}`;
}

export function WalkthroughControls({
  stepIndex,
  isPlaying,
  onTogglePlayback,
  onPrevious,
  onNext,
  onReset,
}: WalkthroughControlsProps) {
  const progress = (stepIndex / lastIndex) * 100;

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

      <div className="flex flex-wrap items-center gap-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
          {getFocusLabel(stepIndex)}
        </p>
        <span aria-hidden="true" className="h-3 w-px bg-white/15" />
        <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
          Beat {stepIndex + 1} / {walkthroughSteps.length}
        </p>
        <div aria-hidden="true" className="h-px w-20 bg-white/15 sm:w-28">
          <div
            className="h-px bg-paper transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export function WalkthroughTimeline({
  stepIndex,
  onSelectStep,
}: WalkthroughTimelineProps) {
  const currentStep = walkthroughSteps[stepIndex];
  const currentCycle = getCycleForStep(currentStep);
  const progress = (stepIndex / lastIndex) * 100;
  const valueText = currentCycle
    ? `Cycle ${currentStep.cycleIndex} of ${walkthroughCycles.length}, ${currentStep.title.toLowerCase()}, beat ${stepIndex + 1} of ${walkthroughSteps.length}`
    : `${currentStep.title}, beat ${stepIndex + 1} of ${walkthroughSteps.length}`;

  return (
    <div className="border-t border-white/15 px-4 py-5 sm:px-6">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="eyebrow text-white/60">Timeline</p>
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
          Scrub the sequence
        </p>
      </div>

      <label htmlFor="walkthrough-timeline" className="sr-only">
        Walkthrough timeline
      </label>
      <div className="relative mt-5 flex items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-white/15"
        >
          <div
            className="h-px bg-paper transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <input
          id="walkthrough-timeline"
          type="range"
          min={0}
          max={lastIndex}
          step={1}
          value={stepIndex}
          aria-valuetext={valueText}
          onChange={(event) => onSelectStep(Number(event.target.value))}
          className="walkthrough-range relative z-10 w-full"
        />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {walkthroughCycles.map((cycle, index) => {
          const isCurrent =
            currentStep.phase !== "complete" &&
            currentStep.cycleIndex === index + 1;
          const isComplete = stepIndex > cycle.advanceIndex;

          return (
            <button
              key={cycle.id}
              type="button"
              onClick={() => onSelectStep(cycle.startIndex)}
              aria-current={isCurrent ? "step" : undefined}
              aria-label={`Go to cycle ${index + 1}: token ${JSON.stringify(cycle.token)}`}
              className={`flex min-h-16 w-full flex-col items-start border px-2.5 py-2 text-left transition-colors focus-visible:outline-paper ${
                isCurrent
                  ? "border-paper bg-paper text-graphite"
                  : isComplete
                    ? "border-white/35 text-white/70 hover:border-white/60 hover:text-paper"
                    : "border-white/15 text-white/55 hover:border-white/40 hover:text-white/75"
              }`}
            >
              <span className="font-mono text-[9px] tracking-[0.12em]">
                Cycle {cycle.number}
              </span>
              <span className="mt-1 whitespace-pre font-mono text-[11px]">
                {cycle.token}
              </span>
              <span
                className={`mt-auto pt-1 font-mono text-[8px] uppercase tracking-[0.12em] ${
                  isCurrent ? "text-graphite/70" : "text-white/55"
                }`}
              >
                {isCurrent ? "Current" : isComplete ? "Consumed" : "Upcoming"}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 font-mono text-[9px] leading-relaxed text-white/55">
        Drag the timeline or use the arrow keys. Cycle markers jump to the first
        prediction for that token.
      </p>
    </div>
  );
}
