"use client";

import { useEffect, useState } from "react";

import { Container } from "@/components/ui/container";
import {
  getWalkthroughStageLabel,
  WalkthroughCandidates,
} from "@/components/walkthrough/walkthrough-candidates";
import {
  WalkthroughControls,
  WalkthroughTimeline,
} from "@/components/walkthrough/walkthrough-controls";
import {
  walkthroughPrompt,
  walkthroughSchema,
  walkthroughSteps,
} from "@/content/walkthrough";

const autoplayDelay = 3200;
const lastIndex = walkthroughSteps.length - 1;

export function Walkthrough() {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const currentStep = walkthroughSteps[stepIndex];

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
    }, autoplayDelay);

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
            {currentStep.number} / {walkthroughSteps.length} · {currentStep.title}
          </p>
        </div>

        <p className="mt-6 max-w-[760px] text-sm leading-relaxed text-white/60 sm:text-base">
          Play the sequence, step through it, or jump to any point on the
          timeline. The model is not run in the browser; every logit and
          probability is authored data for this example.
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

          <WalkthroughControls
            stepIndex={stepIndex}
            isPlaying={isPlaying}
            onTogglePlayback={handleTogglePlayback}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onReset={handleReset}
          />

          <p aria-live="polite" aria-atomic="true" className="sr-only">
            Step {stepIndex + 1} of {walkthroughSteps.length}:{" "}
            {currentStep.title}
          </p>

          <div
            id="walkthrough-stage"
            className="grid grid-cols-1 divide-y divide-white/15 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1.25fr)_minmax(0,0.9fr)] lg:divide-x lg:divide-y-0"
          >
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
                  {walkthroughPrompt}
                </p>
              </div>

              <div className="mt-3 border border-white/10 bg-black/25 p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
                  Schema
                </p>
                <pre
                  className="mt-2 overflow-x-auto font-mono text-[10.5px] leading-relaxed text-white/65 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-paper"
                  tabIndex={0}
                  role="group"
                  aria-label="Example JSON schema"
                >
                  {walkthroughSchema}
                </pre>
              </div>

              <div className="mt-3 border border-white/10 bg-black/25 p-3">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
                    Generated output
                  </p>
                  <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/50">
                    {currentStep.phase === "complete" ? "complete" : "partial"}
                  </span>
                </div>
                <p className="mt-2 whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-white">
                  {currentStep.output ? (
                    currentStep.output
                  ) : (
                    <span className="text-white/55">[empty]</span>
                  )}
                  {currentStep.phase === "complete" ? null : (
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
                <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/60">
                  {getWalkthroughStageLabel(currentStep.phase)}
                </span>
              </div>

              <WalkthroughCandidates step={currentStep} />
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
                    {currentStep.constraint.context}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/50">
                    Expecting
                  </dt>
                  <dd className="text-right font-mono text-[11px] text-white/75">
                    {currentStep.constraint.expecting}
                  </dd>
                </div>
                <div className="flex items-baseline justify-between gap-4 py-3">
                  <dt className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/50">
                    Required left
                  </dt>
                  <dd className="text-right font-mono text-[11px] text-white/75">
                    {currentStep.constraint.requiredRemaining.length > 0
                      ? currentStep.constraint.requiredRemaining.join(", ")
                      : "none"}
                  </dd>
                </div>
              </dl>

              <p className="mt-4 text-xs leading-relaxed text-white/60">
                {currentStep.constraint.note}
              </p>

              <div className="mt-5 border border-white/10 p-3">
                <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/50">
                  Selected token
                </p>
                <p className="mt-2 font-mono text-xs text-white/50">
                  {currentStep.phase === "complete"
                    ? "complete"
                    : currentStep.selectedToken
                      ? currentStep.selectedToken
                      : "pending"}
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-white/15 px-4 py-5 sm:px-6">
            <p className="eyebrow text-white/60">What is happening</p>
            <p className="mt-2 max-w-[900px] text-sm leading-relaxed text-white/65">
              {currentStep.narration}
            </p>
            <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.12em] text-white/50">
              Illustrative logits and probabilities. Not model output.
            </p>
          </div>

          <WalkthroughTimeline
            stepIndex={stepIndex}
            onSelectStep={handleSelectStep}
          />

          <div className="flex flex-col gap-4 border-t border-white/15 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between">
            <p className="max-w-[680px] text-xs leading-relaxed text-white/60">
              This walkthrough shows one first-token decision, then jumps to the
              completed example. The constraint filters choices; it never writes
              the output itself.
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
