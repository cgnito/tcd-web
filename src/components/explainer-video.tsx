import { Container } from "@/components/ui/container";

const videoPath = "/tcd-explainer-final.mp4";

export function ExplainerVideo() {
  return (
    <section
      id="explainer"
      aria-labelledby="explainer-heading"
      className="scroll-mt-20 border-y border-ink/15 bg-graphite text-paper"
    >
      <Container className="py-14 sm:py-18 lg:py-20">
        <div className="flex flex-col gap-6 border-b border-white/15 pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="eyebrow text-white/60">Video explainer</p>
              <span className="border border-white/25 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/60">
                Motion graphic
              </span>
            </div>
            <h2
              id="explainer-heading"
              className="mt-5 max-w-[760px] text-balance text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl lg:text-5xl"
            >
              How TCD and constrained decoding work.
            </h2>
          </div>
          <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.14em] text-white/60">
            3 min 33 sec / 16:9
          </p>
        </div>

        <p className="mt-6 max-w-[820px] text-sm leading-relaxed text-white/65 sm:text-base">
          A short motion graphic video explaining how TCD and constrained
          decoding work.
        </p>

        <div className="mt-10 border border-white/15 bg-black/25 p-2 sm:p-3">
          <video
            controls
            playsInline
            preload="metadata"
            width={1920}
            height={1080}
            aria-label="TCD constrained decoding explainer video"
            className="block h-auto w-full bg-black"
          >
            <source src={videoPath} type="video/mp4" />
            Your browser does not support the video element.{" "}
            <a href={videoPath} className="underline underline-offset-4">
              Open the video file
            </a>
            .
          </video>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
            Motion graphic explainer. Use the player controls to pause or seek.
          </p>
          <a
            href={videoPath}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-white/60 transition-colors hover:text-paper focus-visible:outline-paper"
          >
            Open video file
            <span
              aria-hidden="true"
              className="text-xs transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            >
              ↗
            </span>
          </a>
        </div>
      </Container>
    </section>
  );
}
