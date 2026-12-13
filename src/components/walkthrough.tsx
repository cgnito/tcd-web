"use client";

import { useEffect, useState } from "react";

import { Container } from "@/components/ui/container";
import {
  WalkthroughControls,
  WalkthroughTimeline,
} from "@/components/walkthrough/walkthrough-controls";
import { WalkthroughScene } from "@/components/walkthrough/walkthrough-scene";
import {
  walkthroughCycles,
  walkthroughSteps,
  type WalkthroughPhase,
} from "@/content/walkthrough";

const lastIndex = walkthroughSteps.length - 1;

const phaseDelays: Record<WalkthroughPhase, number> = {
  task: 2200,
  predict: 1600,
  check: 1900,
  mask: 2000,
  probability: 2200,
  select: 1700,
  advance: 2100,
  complete: 2600,
};

function getFocusLabel(stepIndex: number) {
  const step = walkthroughSteps[stepIndex];

  if (step.phase === "task") {
    return "Setup";
  }

  if (step.phase === "complete") {
    return "Complete";
  }

  return `Cycle ${step.cycleIndex} / ${walkthroughCycles.length} · ${step.title}`;
}

export function Walkthrough() {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const currentStep = walkthroughSteps[stepIndex];
  const liveStepLabel =
    currentStep.phase === "task" || currentStep.phase === "complete"
      ? currentStep.title
      : `Cycle ${currentStep.cycleIndex} of ${walkthroughCycles.length}, ${currentStep.title}`;

  useEffect(() => {
    if (!isPlaying || stepIndex >= lastIndex) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (stepIndex === lastIndex - 1) {
        setStepIndex(lastIndex);
        setIsPlaying(false);
        return;
      }

      setStepIndex((index) => index + 1);
    }, phaseDelays[walkthroughSteps[stepIndex].phase]);

    return () => window.clearTimeout(timer);
  }, [isPlaying, stepIndex]);

  function handleTogglePlayback() {
    if (isPlaying) {
      setIsPlaying(false);
      return;
    }

    if (stepIndex === lastIndex) {
      setStepIndex(0);
    }

    setIsPlaying(true);
  }

  function handlePrevious() {
    setIsPlaying(false);
    setStepIndex((index) => Math.max(0, index - 1));
  }

  function handleNext() {
    setIsPlaying(false);
    setStepIndex((index) => Math.min(lastIndex, index + 1));
  }

  function handleReset() {
    setIsPlaying(false);
    setStepIndex(0);
  }

  function handleSelectStep(index: number) {
    setIsPlaying(false);
    setStepIndex(index);
  }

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
                Illustrative simulation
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
            {getFocusLabel(stepIndex)}
          </p>
        </div>

        <p className="mt-6 max-w-[820px] text-sm leading-relaxed text-white/65 sm:text-base">
          Play the sequence or scrub the timeline. Each cycle runs predict,
          check, mask, softmax, select, and advance before the next token is
          scored.{" "}
          <span className="text-white/80">
            Illustrative simulation — no model inference is running in the
            browser.
          </span>
        </p>

        <div className="mt-10 border border-white/15">
          <WalkthroughControls
            stepIndex={stepIndex}
            isPlaying={isPlaying}
            onTogglePlayback={handleTogglePlayback}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onReset={handleReset}
          />

          <p aria-live="polite" aria-atomic="true" className="sr-only">
            {liveStepLabel}, beat {stepIndex + 1} of {walkthroughSteps.length}
          </p>

          <WalkthroughScene step={currentStep} />

          <div className="border-t border-white/15 px-4 py-5 sm:px-6">
            <p className="eyebrow text-white/60">What is happening</p>
            <p
              key={`narration-${currentStep.id}`}
              className="walkthrough-fade mt-2 max-w-[900px] text-sm leading-relaxed text-white/70"
            >
              {currentStep.narration}
            </p>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
              Illustrative logits and probabilities. Not model output.
            </p>
          </div>

          <WalkthroughTimeline
            stepIndex={stepIndex}
            onSelectStep={handleSelectStep}
          />

          <div className="flex flex-col gap-4 border-t border-white/15 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[720px] text-xs leading-relaxed text-white/65">
              The same three representations stay in view across all four
              cycles: the tokenizer&apos;s text, the model&apos;s masked
              distribution, and the parser&apos;s state. The constraint filters
              choices; it never writes the output itself.
            </p>
            <a
              href="#where-the-constraint-fits"
              className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-paper focus-visible:outline-paper"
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
      </Container>
    </section>
  );
}
