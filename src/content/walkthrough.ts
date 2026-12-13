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
  constraint: WalkthroughConstraint;
  candidates: WalkthroughCandidate[];
  selectedToken?: string;
};

export const walkthroughPrompt = "Generate a user profile as JSON.";

export const walkthroughSchema = `{
  "type": "object",
  "properties": {
    "name": { "type": "string" },
    "age": { "type": "integer" },
    "is_student": { "type": "boolean" }
  },
  "required": ["name", "age", "is_student"],
  "additionalProperties": false
}`;

export const walkthroughFinalOutput = `{
  "name": "Ada",
  "age": 21,
  "is_student": true
}`;

const rawCandidates = [
  { token: "{", logit: 4.1, valid: true },
  { token: "The", logit: 3.3, valid: false },
  { token: '" "', logit: 2.9, valid: true },
  { token: "[", logit: 2.6, valid: false },
  { token: '"name"', logit: 2.2, valid: false },
  { token: "42", logit: 1.8, valid: false },
  { token: "true", logit: 1.4, valid: false },
] satisfies Array<Pick<WalkthroughCandidate, "token" | "logit" | "valid">>;

export const walkthroughCandidates: WalkthroughCandidate[] = (() => {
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
})();

const requiredProperties = ["name", "age", "is_student"];

export const walkthroughSteps: WalkthroughStep[] = [
  {
    id: "task",
    number: "01",
    title: "The task",
    phase: "task",
    narration:
      "The prompt asks for a user profile. The schema fixes the field names and types, but the model still has to choose every token in the output.",
    output: "",
    constraint: {
      context: "Before generation",
      expecting: "Object start",
      requiredRemaining: requiredProperties,
      note: "The constraint is compiled before the first token is scored.",
    },
    candidates: [],
  },
  {
    id: "predict",
    number: "02",
    title: "The model predicts",
    phase: "predict",
    narration:
      "The model reads the prompt and produces a logit for every token in its vocabulary. Only a small illustrative candidate set is shown here.",
    output: "",
    constraint: {
      context: "Before first token",
      expecting: "Object start",
      requiredRemaining: requiredProperties,
      note: "The scores come from the model. The constraint has not filtered them yet.",
    },
    candidates: walkthroughCandidates,
  },
  {
    id: "check",
    number: "03",
    title: "The constraint checks candidates",
    phase: "check",
    narration:
      "The current parser state is still before the object. The opening brace and a whitespace token can be consumed; the other candidates cannot.",
    output: "",
    constraint: {
      context: "Before first token",
      expecting: "Object start",
      requiredRemaining: requiredProperties,
      note: "Validity is decided by the current state, not by the model's score.",
    },
    candidates: walkthroughCandidates,
  },
  {
    id: "mask",
    number: "04",
    title: "Invalid logits are masked",
    phase: "mask",
    narration:
      "Each invalid logit becomes negative infinity. The valid logits are left exactly as the model produced them: 4.10 for the brace and 2.90 for the space.",
    output: "",
    constraint: {
      context: "Before first token",
      expecting: "Object start",
      requiredRemaining: requiredProperties,
      note: "Masking changes eligibility, not the valid scores.",
    },
    candidates: walkthroughCandidates,
  },
  {
    id: "probability",
    number: "05",
    title: "Probabilities are calculated",
    phase: "probability",
    narration:
      "Softmax runs over the masked logits. The two valid tokens share all the probability mass; every masked token has probability zero.",
    output: "",
    constraint: {
      context: "Before first token",
      expecting: "Object start",
      requiredRemaining: requiredProperties,
      note: "The brace has probability 0.77 and the space has 0.23.",
    },
    candidates: walkthroughCandidates,
  },
  {
    id: "select",
    number: "06",
    title: "A token is selected",
    phase: "select",
    narration:
      "The decoding strategy samples from the remaining valid distribution and selects the opening brace. It is appended to the output.",
    output: "{",
    constraint: {
      context: "Before first token",
      expecting: "Object start",
      requiredRemaining: requiredProperties,
      note: "The token has been appended, but the parser has not consumed it yet.",
    },
    candidates: walkthroughCandidates,
    selectedToken: "{",
  },
  {
    id: "advance",
    number: "07",
    title: "The constraint state updates",
    phase: "advance",
    narration:
      "The parser consumes the complete decoded text of the selected token. The opening brace moves the constraint into an object body that still requires all three properties.",
    output: "{",
    constraint: {
      context: "Object body",
      expecting: "Property name",
      requiredRemaining: requiredProperties,
      note: "Only the properties listed in the schema can be opened from this state.",
    },
    candidates: walkthroughCandidates,
    selectedToken: "{",
  },
  {
    id: "complete",
    number: "08",
    title: "Generation completes",
    phase: "complete",
    narration:
      "The loop repeats for every remaining token until the object closes. The result is valid against this schema, but local validity alone does not guarantee that every prefix can always reach a complete answer.",
    output: walkthroughFinalOutput,
    constraint: {
      context: "Complete",
      expecting: "Nothing",
      requiredRemaining: [],
      note: "All required properties are present and the object is closed.",
    },
    candidates: [],
  },
];
