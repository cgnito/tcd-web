export type WalkthroughPhase =
  | "task"
  | "predict"
  | "check"
  | "mask"
  | "probability"
  | "select"
  | "advance"
  | "complete";

export type WalkthroughCandidate = {
  token: string;
  logit: number;
  valid: boolean;
  maskedLogit: number;
  probability: number;
};

export type WalkthroughConstraint = {
  context: string;
  expecting: string;
  requiredRemaining: string[];
  note: string;
};

export type WalkthroughStep = {
  id: string;
  number: string;
  title: string;
  phase: WalkthroughPhase;
  narration: string;
  output: string;
  tokens: string[];
  cycleIndex: number;
  cyclePhaseIndex: number;
  constraint: WalkthroughConstraint;
  candidates: WalkthroughCandidate[];
  selectedToken?: string;
};

export type WalkthroughCycle = {
  id: string;
  number: string;
  token: string;
  startIndex: number;
  selectIndex: number;
  advanceIndex: number;
};

export const walkthroughPrompt =
  "Return a JSON object indicating whether the check passed.";

export const walkthroughSchema = `{
  "type": "object",
  "properties": {
    "ok": { "type": "boolean" }
  },
  "required": ["ok"],
  "additionalProperties": false
}`;

export const walkthroughFinalOutput = '{"ok": true}';

type RawCandidate = Pick<WalkthroughCandidate, "token" | "logit" | "valid">;

type RawCycle = {
  id: string;
  token: string;
  beforeTokens: string[];
  afterTokens: string[];
  candidates: RawCandidate[];
  before: WalkthroughConstraint;
  after: WalkthroughConstraint;
};

function buildCandidates(rawCandidates: RawCandidate[]): WalkthroughCandidate[] {
  const validLogits = rawCandidates
    .filter((candidate) => candidate.valid)
    .map((candidate) => candidate.logit);
  const maxLogit = Math.max(...validLogits);
  const denominator = validLogits.reduce(
    (sum, logit) => sum + Math.exp(logit - maxLogit),
    0,
  );

  return rawCandidates.map((candidate) => ({
    ...candidate,
    maskedLogit: candidate.valid
      ? candidate.logit
      : Number.NEGATIVE_INFINITY,
    probability: candidate.valid
      ? Math.exp(candidate.logit - maxLogit) / denominator
      : 0,
  }));
}

const rootConstraint: WalkthroughConstraint = {
  context: "Root value",
  expecting: "JSON object",
  requiredRemaining: ["ok"],
  note: "The schema requires an object with an ok boolean and no additional properties.",
};

const afterOpening: WalkthroughConstraint = {
  context: "Object body",
  expecting: "Colon after the ok key",
  requiredRemaining: ["ok"],
  note: "The parser has read the key ok. Its value is still missing.",
};

const afterColon: WalkthroughConstraint = {
  context: "Property value",
  expecting: "Boolean for ok",
  requiredRemaining: ["ok"],
  note: "The key is declared and waiting for a boolean value. A comma or closing brace cannot appear here.",
};

const afterBoolean: WalkthroughConstraint = {
  context: "Object body",
  expecting: "Closing brace",
  requiredRemaining: [],
  note: "The required ok value is set. The JSON grammar could accept a comma, but the schema has no unused properties left, so only the closing brace can finish the object.",
};

const completeConstraint: WalkthroughConstraint = {
  context: "Complete",
  expecting: "Nothing",
  requiredRemaining: [],
  note: "The object is closed with ok set and no undeclared properties. constraint.is_complete() is true.",
};

const cycles: RawCycle[] = [
  {
    id: "opening",
    token: '{"ok"',
    beforeTokens: [],
    afterTokens: ['{"ok"'],
    candidates: [
      { token: "Hello", logit: 4.8, valid: false },
      { token: '{"ok"', logit: 4.5, valid: true },
      { token: "{", logit: 3.4, valid: true },
      { token: "[", logit: 2.9, valid: false },
      { token: '{"status"', logit: 2.4, valid: false },
    ],
    before: rootConstraint,
    after: afterOpening,
  },
  {
    id: "colon",
    token: ":",
    beforeTokens: ['{"ok"'],
    afterTokens: ['{"ok"', ":"],
    candidates: [
      { token: ":", logit: 4.2, valid: true },
      { token: ": ", logit: 3.3, valid: true },
      { token: ",", logit: 3, valid: false },
      { token: "}", logit: 2.5, valid: false },
      { token: " true", logit: 2, valid: false },
    ],
    before: afterOpening,
    after: afterColon,
  },
  {
    id: "boolean",
    token: " true",
    beforeTokens: ['{"ok"', ":"],
    afterTokens: ['{"ok"', ":", " true"],
    candidates: [
      { token: " true", logit: 4.6, valid: true },
      { token: '"true"', logit: 3.8, valid: false },
      { token: " false", logit: 3.2, valid: true },
      { token: "42", logit: 2.6, valid: false },
      { token: "null", logit: 1.9, valid: false },
    ],
    before: afterColon,
    after: afterBoolean,
  },
  {
    id: "closing",
    token: "}",
    beforeTokens: ['{"ok"', ":", " true"],
    afterTokens: ['{"ok"', ":", " true", "}"],
    candidates: [
      { token: "}", logit: 4.4, valid: true },
      { token: ",", logit: 3.7, valid: false },
      { token: '"ok"', logit: 2.8, valid: false },
      { token: "]", logit: 2.2, valid: false },
      { token: " true", logit: 1.6, valid: false },
    ],
    before: afterBoolean,
    after: completeConstraint,
  },
];

const phaseTitles: Record<
  Exclude<WalkthroughPhase, "task" | "complete">,
  string
> = {
  predict: "Predict",
  check: "Check",
  mask: "Mask",
  probability: "Softmax",
  select: "Select",
  advance: "Advance",
};

function quoteToken(token: string) {
  return JSON.stringify(token);
}

function buildCycleSteps(cycle: RawCycle, cycleIndex: number): WalkthroughStep[] {
  const candidates = buildCandidates(cycle.candidates);
  const beforeOutput = cycle.beforeTokens.join("");
  const afterOutput = cycle.afterTokens.join("");
  const base = {
    cycleIndex: cycleIndex + 1,
    candidates,
  };
  const number = String(cycleIndex + 1).padStart(2, "0");

  return [
    {
      ...base,
      id: `cycle-${cycleIndex + 1}-predict`,
      number,
      title: phaseTitles.predict,
      phase: "predict",
      narration:
        "The model scores the vocabulary with the output so far. Only a small illustrative candidate set is shown, and the highest raw score is not automatically legal.",
      output: beforeOutput,
      tokens: cycle.beforeTokens,
      cyclePhaseIndex: 1,
      constraint: cycle.before,
    },
    {
      ...base,
      id: `cycle-${cycleIndex + 1}-check`,
      number,
      title: phaseTitles.check,
      phase: "check",
      narration: `The parser is at ${cycle.before.expecting.toLowerCase()}. TCD checks each candidate's complete decoded text without changing the real parser state.`,
      output: beforeOutput,
      tokens: cycle.beforeTokens,
      cyclePhaseIndex: 2,
      constraint: cycle.before,
    },
    {
      ...base,
      id: `cycle-${cycleIndex + 1}-mask`,
      number,
      title: phaseTitles.mask,
      phase: "mask",
      narration:
        "Every candidate that cannot be consumed from this state becomes −∞. Legal candidates keep their original logits, even when a masked token had a higher raw score.",
      output: beforeOutput,
      tokens: cycle.beforeTokens,
      cyclePhaseIndex: 3,
      constraint: cycle.before,
    },
    {
      ...base,
      id: `cycle-${cycleIndex + 1}-probability`,
      number,
      title: phaseTitles.probability,
      phase: "probability",
      narration:
        "Softmax runs over the masked logits. Masked candidates receive probability zero; the remaining legal candidates share all the probability mass.",
      output: beforeOutput,
      tokens: cycle.beforeTokens,
      cyclePhaseIndex: 4,
      constraint: cycle.before,
    },
    {
      ...base,
      id: `cycle-${cycleIndex + 1}-select`,
      number,
      title: phaseTitles.select,
      phase: "select",
      narration: `The decoder samples ${quoteToken(cycle.token)} and appends its decoded text. The parser has not consumed it yet.`,
      output: afterOutput,
      tokens: cycle.afterTokens,
      cyclePhaseIndex: 5,
      constraint: cycle.before,
      selectedToken: cycle.token,
    },
    {
      ...base,
      id: `cycle-${cycleIndex + 1}-advance`,
      number,
      title: phaseTitles.advance,
      phase: "advance",
      narration: `The parser consumes ${quoteToken(cycle.token)}. ${cycle.after.note}`,
      output: afterOutput,
      tokens: cycle.afterTokens,
      cyclePhaseIndex: 6,
      constraint: cycle.after,
      selectedToken: cycle.token,
    },
  ];
}

const taskStep: WalkthroughStep = {
  id: "task",
  number: "00",
  title: "The task",
  phase: "task",
  narration:
    "The prompt asks for a JSON result. The schema requires one boolean field, ok, and permits no others. The model will choose every token; the constraint only removes illegal continuations.",
  output: "",
  tokens: [],
  cycleIndex: 0,
  cyclePhaseIndex: 0,
  constraint: rootConstraint,
  candidates: [],
};

const completeStep: WalkthroughStep = {
  id: "complete",
  number: "04",
  title: "Complete",
  phase: "complete",
  narration:
    "After the closing brace is consumed, constraint.is_complete() is true, so the constrained loop stops immediately. It does not wait for EOS. If max_tokens were reached first, generation would stop with a truncated output; if no token were valid, the decoder would raise ValueError.",
  output: walkthroughFinalOutput,
  tokens: ['{"ok"', ":", " true", "}"],
  cycleIndex: cycles.length,
  cyclePhaseIndex: 7,
  constraint: completeConstraint,
  candidates: [],
};

export const walkthroughSteps: WalkthroughStep[] = [
  taskStep,
  ...cycles.flatMap((cycle, index) => buildCycleSteps(cycle, index)),
  completeStep,
].map((step, index) => ({
  ...step,
  number: String(index + 1).padStart(2, "0"),
}));

export const walkthroughCycles: WalkthroughCycle[] = cycles.map(
  (cycle, index) => {
    const startIndex = 1 + index * 6;

    return {
      id: cycle.id,
      number: String(index + 1).padStart(2, "0"),
      token: cycle.token,
      startIndex,
      selectIndex: startIndex + 4,
      advanceIndex: startIndex + 5,
    };
  },
);

export function getCycleForStep(step: WalkthroughStep) {
  if (step.phase === "task" || step.phase === "complete") {
    return null;
  }

  return walkthroughCycles[step.cycleIndex - 1] ?? null;
}
