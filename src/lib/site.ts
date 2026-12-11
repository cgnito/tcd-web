export const siteConfig = {
  name: "TCD",
  fullName: "Tiny Constrained Decoder",
  title: "Building a Constrained Decoder from Scratch — TCD",
  description:
    "A first-principles look at how language models can be guided to produce structured output, one token at a time.",
  githubUrl: "https://github.com/cgnito/tcd",
  benchmarkDocsUrl: "https://github.com/cgnito/tcd/blob/main/docs/benchmarking.md",
  benchmarkResultsUrl: "https://github.com/cgnito/tcd/tree/main/benchmark/results",
} as const;

export const navigation = [
  { label: "Walkthrough", href: "#walkthrough" },
  { label: "Article", href: "#why-tcd" },
  { label: "Experiments", href: "#experiments" },
] as const;
