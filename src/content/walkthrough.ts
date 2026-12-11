export const walkthroughSteps = [
  {
    number: "01",
    title: "The task",
    description:
      "A prompt asks for a user profile. The schema describes the fields and types the decoder must preserve.",
  },
  {
    number: "02",
    title: "The model predicts",
    description:
      "The model reads the context and produces a score, or logit, for each token in its vocabulary.",
  },
  {
    number: "03",
    title: "The constraint checks",
    description:
      "The current parser state determines which candidate tokens can be consumed.",
  },
  {
    number: "04",
    title: "Invalid logits are masked",
    description:
      "Candidates that cannot be consumed become negative infinity. Valid logits remain unchanged.",
  },
  {
    number: "05",
    title: "Probabilities are calculated",
    description:
      "After softmax, masked tokens have zero probability and valid tokens share the remaining mass.",
  },
  {
    number: "06",
    title: "A token is selected",
    description:
      "The decoding strategy samples from the valid distribution and appends the selected token.",
  },
  {
    number: "07",
    title: "The state updates",
    description:
      "The parser and automaton advance to account for the selected token's full decoded text.",
  },
  {
    number: "08",
    title: "Generation continues",
    description:
      "The loop repeats until the schema is complete. The final output is valid JSON.",
  },
] as const;

export const walkthroughPreview = {
  stepIndex: 3,
  prompt: "Generate a user profile as JSON.",
  schema: `{
  "type": "object",
  "properties": {
    "name": { "type": "string" },
    "age": { "type": "integer" },
    "is_student": { "type": "boolean" }
  },
  "required": ["name", "age", "is_student"]
}`,
  output: '{"name": "Ada", ',
  state: {
    context: "Object body",
    expecting: "Property name",
    requiredRemaining: ["age", "is_student"],
    note: "The object cannot close until the required properties are present.",
  },
  candidates: [
    {
      token: '"age"',
      logit: "2.80",
      valid: true,
      afterMask: "2.80",
      probability: "0.71",
    },
    {
      token: '"is_student"',
      logit: "1.90",
      valid: true,
      afterMask: "1.90",
      probability: "0.29",
    },
    {
      token: "42",
      logit: "3.40",
      valid: false,
      afterMask: "-∞",
      probability: "0",
    },
    {
      token: "true",
      logit: "1.70",
      valid: false,
      afterMask: "-∞",
      probability: "0",
    },
    {
      token: "}",
      logit: "2.00",
      valid: false,
      afterMask: "-∞",
      probability: "0",
    },
    {
      token: "[",
      logit: "2.20",
      valid: false,
      afterMask: "-∞",
      probability: "0",
    },
  ],
  note: "A small illustrative candidate set. Whitespace tokens are omitted.",
} as const;
