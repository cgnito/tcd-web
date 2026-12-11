export const heroContent = {
  eyebrow: "Constrained decoding · an educational project",
  titleLines: ["Making language", "models follow"],
  titleAccent: "rules.",
  description:
    "TCD is an educational project about constrained decoding. Language models generate text one token at a time; a constraint checks which of those tokens are allowed, so the output follows a defined structure.",
  note: "The constraint decides what is legal. The model decides what is likely.",
  primaryCta: { label: "Start with the idea", href: "#learn" },
  secondaryCta: { label: "View on GitHub", href: "https://github.com/cgnito/tcd" },
  topics: ["Regex constraints", "JSON Schema subset", "Token-level filtering"],
} as const;

export const concepts = [
  {
    number: "01",
    title: "The model proposes",
    body: "At every step, the language model assigns a score — a logit — to each token in its vocabulary.",
  },
  {
    number: "02",
    title: "The constraint filters",
    body: "TCD checks the current constraint state and decides which tokens can legally come next.",
  },
  {
    number: "03",
    title: "The output stays valid",
    body: "Disallowed logits become −∞, so the model can only choose from tokens that preserve the rule.",
  },
] as const;

export const tokenPreview = {
  step: "02 / 09",
  constraint: "JSON object · required key",
  state: "object / expecting key",
  output: "{",
  candidates: [
    { token: '"name"', logit: "+1.84", valid: true, leading: true },
    { token: '"age"', logit: "+1.12", valid: true, leading: false },
    { token: '"is_student"', logit: "+0.68", valid: true, leading: false },
    { token: "Sure", logit: "−∞", valid: false, leading: false },
    { token: "The", logit: "−∞", valid: false, leading: false },
  ],
} as const;
