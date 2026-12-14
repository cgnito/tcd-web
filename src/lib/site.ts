export const siteConfig = {
  name: "TCD",
  fullName: "Tiny Constrained Decoder",
  title: "Building a Constrained Decoder from Scratch — TCD",
  description:
    "A first-principles look at how language models can be guided to produce structured output, one token at a time.",
  githubUrl: "https://github.com/cgnito/tcd",
  releaseUrl: "https://github.com/cgnito/tcd/releases",
  benchmarkDocsUrl: "https://github.com/cgnito/tcd/blob/main/docs/benchmarking.md",
  benchmarkResultsUrl: "https://github.com/cgnito/tcd/tree/main/benchmark/results",
  author: {
    name: "Abdulrahmon Adebayo",
    preferredName: "Ayo",
    displayName: "Abdulrahmon Adebayo (Ayo)",
    email: "abdulrahmon11052008@gmail.com",
    description: "I build things around software, systems, and AI.",
    githubUrl: "https://github.com/cgnito",
    xUrl: "https://x.com/ayoseed",
    linkedinUrl: "https://www.linkedin.com/in/ayoseed/",
  },
} as const;

export const navigation = [
  { label: "Walkthrough", href: "#walkthrough" },
  { label: "Article", href: "#why-tcd" },
  { label: "Experiments", href: "#experiments" },
] as const;
