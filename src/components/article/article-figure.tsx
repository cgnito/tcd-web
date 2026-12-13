import type { ArticleFigureVariant } from "@/content/article";

const pipelineSteps = [
  { label: "Context", detail: "prompt + output so far", owner: "Model" },
  { label: "Logits", detail: "one score per vocabulary ID", owner: "Model" },
  { label: "Valid IDs", detail: "valid_token_ids()", owner: "Constraint" },
  { label: "Mask", detail: "-inf outside the valid set", owner: "Decoder" },
  { label: "Softmax", detail: "temperature + renormalise", owner: "Decoder" },
  { label: "Sample", detail: "one token ID", owner: "Decoder" },
  { label: "Consume", detail: "advance constraint state", owner: "Constraint" },
  { label: "Repeat", detail: "next model pass", owner: "Loop" },
];

const maskRows = [
  { token: "{", logit: "4.10", mask: "0", result: "4.10", probability: "0.77", valid: true },
  { token: '" "', logit: "2.90", mask: "0", result: "2.90", probability: "0.23", valid: true },
  { token: "The", logit: "3.30", mask: "-inf", result: "-inf", probability: "0", valid: false },
  { token: "[", logit: "2.60", mask: "-inf", result: "-inf", probability: "0", valid: false },
];

const tokenRows = [
  {
    token: "yes",
    text: "yes",
    walk: "q0 → q1 → q4 → q5",
    result: "valid, accepting",
    valid: true,
  },
  {
    token: "ye",
    text: "ye",
    walk: "q0 → q1 → q4",
    result: "valid, not complete",
    valid: true,
  },
  {
    token: "yess",
    text: "yess",
    walk: "fails at the second s",
    result: "rejected",
    valid: false,
  },
  {
    token: "<eos>",
    text: "—",
    walk: "not indexed",
    result: "special token skipped",
    valid: false,
  },
];

const parserStack = [
  {
    depth: "02",
    frame: "user object",
    phase: "key_or_end",
    detail: 'waiting for "name" or }',
  },
  {
    depth: "01",
    frame: "root object",
    phase: "value",
    detail: 'pending property "user"',
  },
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
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
          Generation loop
        </p>
        <div className="flex gap-4 font-mono text-[10px] uppercase tracking-[0.12em] text-white/55">
          <span>model</span>
          <span>constraint</span>
          <span>decoder</span>
          <span>loop</span>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
        {pipelineSteps.map((step, index) => (
          <div key={step.label} className="bg-graphite p-4">
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
                {String(index + 1).padStart(2, "0")}
              </p>
              <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-white/55">
                {step.owner}
              </p>
            </div>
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
        Illustrative first-token candidates
      </div>
      <div
        className="overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-paper"
        role="group"
        aria-label="Scrollable first-token candidate table"
        tabIndex={0}
      >
        <table className="w-full min-w-[560px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
              <th className="px-4 py-3 font-normal" scope="col">
                Token
              </th>
              <th className="px-4 py-3 text-right font-normal" scope="col">
                Logit
              </th>
              <th className="px-4 py-3 text-right font-normal" scope="col">
                Mask
              </th>
              <th className="px-4 py-3 text-right font-normal" scope="col">
                After mask
              </th>
              <th className="px-4 py-3 text-right font-normal" scope="col">
                Probability
              </th>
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
        The quoted blank is one whitespace token. Valid logits keep their values.
        Masked logits become -inf, so softmax gives them zero probability.
      </p>
    </div>
  );
}

function RegexFigure() {
  return (
    <div className="overflow-hidden border border-ink/15 bg-graphite text-paper">
      <div className="grid gap-px bg-white/10 sm:grid-cols-3">
        <div className="bg-graphite p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
            Pattern
          </p>
          <p className="mt-5 font-mono text-lg">yes|no</p>
          <p className="mt-1 font-mono text-[10px] text-white/60">
            literal alternatives
          </p>
        </div>
        <div className="bg-graphite p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
            NFA shape
          </p>
          <pre
            className="mt-4 overflow-x-auto font-mono text-[11px] leading-relaxed text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-paper"
            tabIndex={0}
            role="group"
            aria-label="NFA construction"
          >
{`start ─ε→ y·e·s ─ε→ accept
      ─ε→ n·o   ─ε→ accept`}
          </pre>
          <p className="mt-1 font-mono text-[10px] text-white/60">
            Thompson construction
          </p>
        </div>
        <div className="bg-graphite p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
            DFA state path
          </p>
          <pre
            className="mt-4 overflow-x-auto font-mono text-[11px] leading-relaxed text-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-paper"
            tabIndex={0}
            role="group"
            aria-label="DFA state path"
          >
{`q0 → q1 → q4 → q5*
q0 → q2 → q3*`}
          </pre>
          <p className="mt-1 font-mono text-[10px] text-white/60">
            * accepting state
          </p>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-4">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
          DFA transitions
        </p>
        <div className="mt-3 grid gap-2 font-mono text-[11px] leading-relaxed text-white/80">
          <p
            className="overflow-x-auto whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-paper"
            tabIndex={0}
            role="group"
            aria-label="DFA transition path through yes"
          >
            q0 --y--&gt; q1 --e--&gt; q4 --s--&gt; q5 (accept)
          </p>
          <p
            className="overflow-x-auto whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-paper"
            tabIndex={0}
            role="group"
            aria-label="DFA transition path through no"
          >
            q0 --n--&gt; q2 --o--&gt; q3 (accept)
          </p>
        </div>
      </div>
      <p className="border-t border-white/10 px-4 py-3 font-mono text-[10px] leading-relaxed text-white/60">
        States q3 and q5 are accepting. There is no outgoing transition from
        either, so extra characters are rejected.
      </p>
    </div>
  );
}

function ParserFigure() {
  return (
    <div className="overflow-hidden border border-ink/15 bg-graphite text-paper">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
          Parser state
        </p>
        <p className="font-mono text-[10px] text-white/60">
          prefix: {'{"user": {'}
        </p>
      </div>
      <div className="p-4 sm:p-5">
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
          Stack, top first
        </p>
        <div className="mt-3 space-y-2">
          {parserStack.map((item) => (
            <div
              key={item.depth}
              className="border border-white/15 bg-white/[0.03] px-3 py-3 sm:px-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <p className="font-mono text-xs">
                  <span className="mr-3 text-white/50">{item.depth}</span>
                  {item.frame}
                </p>
                <p className="font-mono text-[10px] text-white/60">
                  phase: {item.phase}
                </p>
              </div>
              <p className="mt-1 font-mono text-[10px] text-white/50">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
        <div className="mt-4 grid gap-3 border-t border-white/10 pt-3 sm:grid-cols-2">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
              Schema
            </p>
            <p className="mt-1 font-mono text-[10px] leading-relaxed text-white/60">
              inner object requires name; additionalProperties is false.
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
              Next symbols
            </p>
            <p className="mt-1 font-mono text-[10px] leading-relaxed text-white/60">
              &quot; , &#125; , and whitespace. The closing brace is listed but
              fails the required-property check when consumed.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function TokenizerFigure() {
  return (
    <div className="overflow-hidden border border-ink/15 bg-graphite text-paper">
      <div className="border-b border-white/10 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/60">
        Candidates from q0 for yes|no
      </div>
      <div
        className="overflow-x-auto focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-paper"
        role="group"
        aria-label="Scrollable tokeniser candidate table"
        tabIndex={0}
      >
        <table className="w-full min-w-[620px] border-collapse text-left">
          <thead>
            <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-[0.12em] text-white/60">
              <th className="px-4 py-3 font-normal" scope="col">
                Token
              </th>
              <th className="px-4 py-3 font-normal" scope="col">
                Decoded text
              </th>
              <th className="px-4 py-3 font-normal" scope="col">
                DFA walk
              </th>
              <th className="px-4 py-3 font-normal" scope="col">
                Result
              </th>
            </tr>
          </thead>
          <tbody className="font-mono text-xs">
            {tokenRows.map((row) => (
              <tr
                key={row.token}
                className={
                  row.valid
                    ? "border-b border-white/10 text-white/80"
                    : "border-b border-white/10 text-white/50 last:border-b-0"
                }
              >
                <td className="px-4 py-3">{row.token}</td>
                <td className="px-4 py-3">{row.text}</td>
                <td className="px-4 py-3 text-[11px]">{row.walk}</td>
                <td className="px-4 py-3 text-[11px]">{row.result}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="border-t border-white/10 px-4 py-3 font-mono text-[10px] leading-relaxed text-white/60">
        The constraint checks the complete decoded text, not only the first
        character. A token can be valid without completing the pattern.
      </p>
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
