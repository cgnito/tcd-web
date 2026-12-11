import { tokenPreview } from "@/content/home";

export function TokenPreview() {
  return (
    <div id="interactive" className="scroll-mt-28">
      <div className="relative">
        <div
          aria-hidden="true"
          className="absolute -inset-2 translate-x-2 translate-y-2 border border-ink/20 bg-amber/25"
        />

        <figure className="relative border border-ink bg-ink text-paper">
          <div className="flex items-center justify-between gap-4 border-b border-paper/15 px-4 py-3">
            <div className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 bg-teal" />
              <span className="eyebrow text-[10px] text-paper/70">
                Illustrative preview
              </span>
            </div>
            <span className="font-mono text-[10px] tracking-[0.14em] text-paper/55">
              STEP {tokenPreview.step}
            </span>
          </div>

          <div className="border-b border-paper/10 px-4 py-4">
            <dl className="grid grid-cols-[5.5rem_1fr] gap-x-3 gap-y-1.5 font-mono text-[10px] uppercase tracking-[0.12em]">
              <dt className="text-paper/50">constraint</dt>
              <dd className="text-amber">{tokenPreview.constraint}</dd>
              <dt className="text-paper/50">state</dt>
              <dd className="text-teal">{tokenPreview.state}</dd>
            </dl>
          </div>

          <table className="w-full border-collapse text-left">
            <caption className="sr-only">
              Illustrative valid and invalid token candidates for a JSON object
              constraint
            </caption>
            <thead>
              <tr className="border-b border-paper/10">
                <th
                  scope="col"
                  className="px-4 py-2 font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-paper/50"
                >
                  Token
                </th>
                <th
                  scope="col"
                  className="px-2 py-2 text-right font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-paper/50"
                >
                  Logit
                </th>
                <th
                  scope="col"
                  className="px-4 py-2 text-right font-mono text-[9px] font-medium uppercase tracking-[0.14em] text-paper/50"
                >
                  Gate
                </th>
              </tr>
            </thead>
            <tbody>
              {tokenPreview.candidates.map((candidate) => (
                <tr
                  key={candidate.token}
                  className={`border-b border-paper/10 last:border-b-0 ${
                    candidate.valid ? "bg-teal/[0.07]" : "bg-coral/[0.06]"
                  }`}
                >
                  <td className="px-4 py-2.5">
                    <div className="flex items-center gap-2">
                      <code className="font-mono text-[12px] text-paper/90">
                        {candidate.token}
                      </code>
                      {candidate.leading ? (
                        <span className="bg-amber px-1 py-0.5 font-mono text-[8px] uppercase tracking-[0.1em] text-ink">
                          next
                        </span>
                      ) : null}
                    </div>
                  </td>
                  <td
                    className={`px-2 py-2.5 text-right font-mono text-[11px] ${
                      candidate.valid ? "text-paper/65" : "text-coral"
                    }`}
                  >
                    {candidate.logit}
                  </td>
                  <td className="px-4 py-2.5 text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.12em] ${
                        candidate.valid ? "text-teal" : "text-coral"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`size-1 ${
                          candidate.valid ? "bg-teal" : "bg-coral"
                        }`}
                      />
                      {candidate.valid ? "allow" : "block"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="border-t border-paper/15 px-4 py-4">
            <div className="flex items-center justify-between gap-3">
              <span className="eyebrow text-[9px] text-paper/50">
                Generated output
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.12em] text-teal">
                Valid prefix
              </span>
            </div>
            <div className="mt-3 flex items-center gap-2 font-mono text-sm">
              <code>
                <span className="text-amber">{tokenPreview.output}</span>
              </code>
              <span
                aria-hidden="true"
                className="h-4 w-1.5 bg-amber motion-safe:animate-pulse"
              />
            </div>
          </div>

          <figcaption className="border-t border-paper/10 px-4 py-3 text-[11px] leading-relaxed text-paper/60">
            Illustrative logits only. No model is running in your browser;
            whitespace tokens are omitted. The full interactive walkthrough
            arrives in a later phase.
          </figcaption>
        </figure>
      </div>

      <div
        aria-hidden="true"
        className="mt-6 flex items-center justify-between gap-4 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/50"
      >
        <span>Accepted tokens keep their logits.</span>
        <span>Invalid tokens → −∞</span>
      </div>
    </div>
  );
}
