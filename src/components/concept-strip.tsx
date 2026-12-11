import { Container } from "@/components/ui/container";
import { concepts } from "@/content/home";

export function ConceptStrip() {
  return (
    <section id="learn" className="scroll-mt-24 py-20 sm:py-24 lg:py-32">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
          <div>
            <p className="eyebrow text-teal">The idea · 01</p>
            <h2 className="mt-5 max-w-md text-balance font-display text-3xl font-semibold leading-[1.05] tracking-[-0.03em] sm:text-4xl">
              A rule sits between the model and its next token.
            </h2>
            <p className="mt-5 max-w-sm text-base leading-relaxed text-ink/65">
              Prompting asks the model to comply after the fact. Constrained
              decoding changes what the model is allowed to choose while it
              generates.
            </p>
          </div>

          <ol className="grid gap-px border border-ink/15 bg-ink/15 sm:grid-cols-3">
            {concepts.map((concept) => (
              <li key={concept.number} className="bg-paper p-6 lg:p-7">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-teal">
                    {concept.number}
                  </span>
                  <span aria-hidden="true" className="h-px w-6 bg-ink/15" />
                </div>
                <h3 className="mt-8 font-display text-xl font-semibold tracking-[-0.02em]">
                  {concept.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink/65">
                  {concept.body}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
