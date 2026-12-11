import type { ArticleFigureVariant } from "@/content/article";

const pipelineSteps = [
  { label: "Context", detail: "prompt + output" },
  { label: "Model", detail: "logits" },
  { label: "Constraint", detail: "valid token IDs" },
  { label: "Mask", detail: "invalid → -∞" },
  { label: "Softmax", detail: "probabilities" },
  { label: "Next token", detail: "sample + append" },
];

const maskRows = [
  { token: '"age"', logit: "2.80", mask: "0", result: "2.80", probability: "0.71", valid: true },
  { token: '"is_student"', logit: "1.90", mask: "0", result: "1.90", probability: "0.29", valid: true },
  { token: "42", logit: "3.40", mask: "-∞", result: "-∞", probability: "0", valid: false },
  { token: "true", logit: "1.70", mask: "-∞", result: "-∞", probability: "0", valid: false },
];

const tokenRows = [
  { token: '"age"', text: '"age"', check: "consume every character" },
  { token: '": "', text: '": "', check: "consume both characters" },
  { token: "true", text: "true", check: "consume every character" },
  { token: "<eos>", text: "—", check: "excluded special token" },
];

function Caption({ children }: { children: string }) {
  return (
    <figcaption className="mt-3 text-sm leading-relaxed text-ash">
      {children}
    </figcaption>
  );
}

function PipelineFigure() {
  return (
    <div className="overflow-hidden border border-ink/15 bg-graphite text-paper">
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6">
        {pipelineSteps.map((step, index) => (
          <div
            key={step.label}
            className="border-b border-r border-white/10 p-4 last:border-r-0 sm:p-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
              {String(index + 1).padStart(2, "0")}
            </p>
            <p className="mt-4 text-sm font-medium leading-tight">{step.label}</p>
            <p className="mt-1 font-mono text-[10px] leading-relaxed text-white/60">
              {step.detail}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MaskingFigure() {
  return (
    <div className="overflow-hidden border border-ink/15 bg-graphite text-paper">
      <div className="border-b border-white/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
        Illustrative candidate set
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[540px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
              <th className="px-4 py-3 font-normal">Token</th>
              <th className="px-4 py-3 text-right font-normal">Logit</th>
              <th className="px-4 py-3 text-right font-normal">Mask</th>
              <th className="px-4 py-3 text-right font-normal">After mask</th>
              <th className="px-4 py-3 text-right font-normal">Probability</th>
            </tr>
          </thead>
          <tbody className="font-mono text-xs">
            {maskRows.map((row) => (
              <tr
                key={row.token}
                className={
                  row.valid
                    ? "border-b border-white/10 text-paper"
                    : "border-b border-white/10 text-white/50"
                }
              >
                <td className="px-4 py-3">{row.token}</td>
                <td className="px-4 py-3 text-right">{row.logit}</td>
                <td className="px-4 py-3 text-right">{row.mask}</td>
                <td className="px-4 py-3 text-right">{row.result}</td>
                <td className="px-4 py-3 text-right">{row.probability}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-white/10 px-4 py-3 font-mono text-[10px] leading-relaxed text-white/60">
        Valid logits are preserved. Masked logits become -∞, so softmax gives them
        zero probability.
      </p>
    </div>
  );
}

function RegexFigure() {
  return (
    <div className="border border-ink/15 bg-graphite p-4 text-paper sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-stretch">
        {[
          { label: "Pattern", value: "(cat|dog)(cat|dog)*", note: "source grammar" },
          { label: "NFA", value: "ε + branching", note: "non-deterministic" },
          { label: "DFA", value: "deterministic", note: "one state per input" },
        ].map((item, index) => (
          <div key={item.label} className="flex flex-1 items-stretch gap-3">
            <div className="flex-1 border border-white/15 bg-white/[0.03] p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                {item.label}
              </p>
              <p className="mt-5 break-words font-mono text-sm leading-relaxed">
                {item.value}
              </p>
              <p className="mt-1 font-mono text-[10px] text-white/60">{item.note}</p>
            </div>
            {index < 2 ? (
              <span
                aria-hidden="true"
                className="hidden self-center font-mono text-sm text-white/50 sm:block"
              >
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[10px] leading-relaxed text-white/60">
        Each DFA state represents a set of NFA states. The decoder only needs to
        track the current DFA state.
      </p>
    </div>
  );
}

function ParserFigure() {
  const stack = [
    { label: "object", detail: "expecting a property name or }" },
    { label: 'property "name"', detail: "awaiting the colon" },
    { label: "string value", detail: "inside a JSON string" },
  ];

  return (
    <div className="border border-ink/15 bg-graphite p-4 text-paper sm:p-6">
      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
        Parser stack
      </p>
      <div className="mt-4 space-y-2">
        {stack.map((item, index) => (
          <div
            key={item.label}
            className="flex flex-col gap-1 border border-white/15 bg-white/[0.03] px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between"
          >
            <p className="font-mono text-xs">
              <span className="mr-3 text-white/50">{String(index + 1).padStart(2, "0")}</span>
              {item.label}
            </p>
            <p className="pl-8 font-mono text-[10px] text-white/60 sm:pl-0">
              {item.detail}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 border-t border-white/10 pt-3 sm:grid-cols-2">
        <p className="font-mono text-[10px] leading-relaxed text-white/60">
          Grammar state: inside value, next legal input depends on the active
          context.
        </p>
        <p className="font-mono text-[10px] leading-relaxed text-white/60">
          Schema state: expected type, remaining required fields, and allowed
          properties.
        </p>
      </div>
    </div>
  );
}

function TokenizerFigure() {
  return (
    <div className="overflow-hidden border border-ink/15 bg-graphite text-paper">
      <div className="border-b border-white/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
        Token ID → decoded text → constraint check
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[520px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
              <th className="px-4 py-3 font-normal">Candidate</th>
              <th className="px-4 py-3 font-normal">Decoded text</th>
              <th className="px-4 py-3 font-normal">Check</th>
            </tr>
          </thead>
          <tbody className="font-mono text-xs">
            {tokenRows.map((row) => (
              <tr key={row.token} className="border-b border-white/10 last:border-b-0">
                <td className="px-4 py-3">{row.token}</td>
                <td className="px-4 py-3 text-white/65">{row.text}</td>
                <td className="px-4 py-3 text-[11px] text-white/60">{row.check}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function ArticleFigure({
  variant,
  caption,
}: {
  variant: ArticleFigureVariant;
  caption: string;
}) {
  return (
    <figure className="my-8">
      {variant === "pipeline" ? <PipelineFigure /> : null}
      {variant === "masking" ? <MaskingFigure /> : null}
      {variant === "regex" ? <RegexFigure /> : null}
      {variant === "parser" ? <ParserFigure /> : null}
      {variant === "tokenizer" ? <TokenizerFigure /> : null}
      <Caption>{caption}</Caption>
    </figure>
  );
}
