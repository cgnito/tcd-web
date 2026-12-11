import { siteConfig } from "@/lib/site";

export type ArticleFigureVariant =
  | "pipeline"
  | "masking"
  | "regex"
  | "parser"
  | "tokenizer";

export type ArticleBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "subheading"; text: string }
  | { kind: "list"; ordered?: boolean; items: string[] }
  | { kind: "code"; language: string; code: string; caption?: string }
  | { kind: "figure"; variant: ArticleFigureVariant; caption: string }
  | { kind: "note"; label: string; text: string }
  | {
      kind: "table";
      caption?: string;
      head: string[];
      align?: ("left" | "center" | "right")[];
      rows: string[][];
    };

export type ArticleSection = {
  id: string;
  number: string;
  title: string;
  blocks: ArticleBlock[];
};

export const article = {
  eyebrow: "Tiny Constrained Decoder",
  title: "Building a Constrained Decoder from Scratch",
  description:
    "A first-principles look at how language models can be guided to produce structured output, one token at a time.",
  intro: [
    "Language models generate text one token at a time. Most of the time, that flexibility is useful. But when an application expects a particular structure — say, a JSON object with specific fields — flexibility can become a problem.",
    "A prompt can ask a model to return valid JSON, but it cannot guarantee that the response will follow the requested structure. The model might produce malformed JSON, omit a required field, use the wrong type, or include properties the application does not expect.",
    "One common approach is to generate first, validate afterwards, and retry when the output is invalid. That can help, but the application only discovers the problem after generation.",
    "Constrained decoding takes a different approach. Instead of checking the output after it has been generated, it restricts which tokens the model is allowed to select while generation is happening.",
    "I built TCD (Tiny Constrained Decoder) to understand how this works below the API level. Rather than simply using an existing library, I wanted to implement a small version myself and understand the mechanics behind it.",
  ],
} as const;

export const sections: ArticleSection[] = [
  {
    id: "why-tcd",
    number: "01",
    title: "Why I built TCD",
    blocks: [
      {
        kind: "paragraph",
        text: "I first came across [.txt](https://dottxt.ai/) while looking for websites for design inspiration. I didn't know much about the project at the time. Following that trail eventually led me to [Outlines](https://github.com/dottxt-ai/outlines) and the problem of structured generation.",
      },
      {
        kind: "paragraph",
        text: "I became interested in what was happening underneath the high-level APIs. I wanted to understand how a language model could be guided to produce structured output without relying entirely on prompting or repeatedly fixing invalid responses.",
      },
      {
        kind: "paragraph",
        text: "So I decided to build a smaller implementation from scratch. The goal wasn't to create a production replacement for existing libraries. It was to understand the underlying mechanics by implementing them myself.",
      },
      {
        kind: "paragraph",
        text: "That smaller implementation became TCD. It is deliberately narrow — regex constraints, a subset of JSON Schema, and a generation loop small enough to trace end to end.",
      },
    ],
  },
  {
    id: "what-is-constrained-decoding",
    number: "02",
    title: "What is constrained decoding?",
    blocks: [
      {
        kind: "paragraph",
        text: "A language model does not produce a whole document at once. It generates autoregressively: it receives the context so far, scores every token in its vocabulary, selects one token, appends it to the context, and repeats.",
      },
      {
        kind: "paragraph",
        text: "Those scores are called logits. A logit is an unnormalised number. On its own it does not mean much; what matters is how it compares with the other scores. A decoding strategy turns the scores into a choice — greedy decoding takes the highest-scoring token, while temperature sampling selects from the resulting probability distribution.",
      },
      {
        kind: "paragraph",
        text: "Without a constraint, any token in the vocabulary is a possible choice. Most of the time that is exactly what we want. But when an application needs a JSON object with a particular shape, a model can produce something that looks plausible and is still invalid.",
      },
      {
        kind: "paragraph",
        text: "Constrained decoding changes the set of available choices rather than the model's preferences. After the model scores its vocabulary, the constraint determines which token IDs are legal from the current state. Tokens that cannot be consumed are removed before sampling.",
      },
      {
        kind: "paragraph",
        text: "This is different from asking the model to behave. A prompt is part of the context, and it influences the model's distribution; it cannot make a particular token impossible. A constraint operates on the distribution itself. If a token cannot be consumed by the current constraint state, it receives zero probability.",
      },
      {
        kind: "note",
        label: "The key distinction",
        text: "The constraint does not generate the JSON. It answers a narrower question: given the output so far, which next tokens are legal?",
      },
    ],
  },
  {
    id: "where-the-constraint-fits",
    number: "03",
    title: "Where the constraint fits",
    blocks: [
      {
        kind: "paragraph",
        text: "The generation loop in TCD has a short sequence of steps. The constraint participates after the model has produced scores and before a token is selected.",
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "The model receives the current context.",
          "The model produces logits for its vocabulary.",
          "The constraint checks which tokens are valid from the current constraint state.",
          "Invalid token logits are replaced with negative infinity (`-inf`).",
          "Valid logits remain unchanged.",
          "Softmax and the decoding strategy select from the remaining valid tokens.",
          "The selected token is appended to the output.",
          "The constraint state is updated.",
          "The process repeats.",
        ],
      },
      {
        kind: "figure",
        variant: "pipeline",
        caption:
          "The constraint sits between the model's logits and the decoding strategy. The model still scores its full vocabulary; the constraint decides which scores survive.",
      },
      {
        kind: "paragraph",
        text: "The masking step is deliberately small. TCD builds a mask with `0` at valid token IDs and `-inf` everywhere else, then adds it to the logits. Addition is enough: adding `-inf` produces `-inf`, while adding zero leaves a valid logit unchanged.",
      },
      {
        kind: "code",
        language: "python",
        code: `mask = torch.full_like(logits, float("-inf"))
mask[valid_token_ids] = 0.0
masked_logits = logits + mask

probs = softmax(masked_logits / temperature)
selected_id = multinomial(probs)`,
        caption:
          "A simplified view of the masking step in TCD's generation loop.",
      },
      {
        kind: "paragraph",
        text: "Negative infinity is a convenient sentinel because it survives softmax cleanly. `exp(-inf)` is zero, so masked tokens receive exactly zero probability. The valid logits are not set to zero, and they are not re-scored. They keep their original values. Softmax then renormalises the distribution over the valid tokens, which changes their relative probabilities compared with the unconstrained distribution.",
      },
      {
        kind: "figure",
        variant: "masking",
        caption:
          "A second candidate token is removed, not given a score of zero. Its logit becomes negative infinity, and its probability after softmax becomes zero.",
      },
      {
        kind: "subheading",
        text: "A local check, not a proof",
      },
      {
        kind: "paragraph",
        text: "A token being valid means that it can be consumed from the current constraint state. It does not prove that a complete valid sequence remains reachable from that point. A JSON prefix can be legal now and still lead to a dead end later. TCD does not perform unrestricted global lookahead or backtracking, so its check is local to the current state.",
      },
    ],
  },
  {
    id: "how-tcd-represents-constraints",
    number: "04",
    title: "How TCD represents constraints",
    blocks: [
      {
        kind: "paragraph",
        text: "TCD has two constraint paths: regular expressions and a subset of JSON Schema. Both answer the same question through a common interface. A constraint can be bound to a model and tokenizer, list the token IDs that are valid right now, consume a selected token, and report whether the output is complete.",
      },
      {
        kind: "paragraph",
        text: "That interface keeps the decoder generic. The generation loop does not need to know whether an automaton or a JSON parser is underneath. It only needs the current set of valid token IDs.",
      },
      {
        kind: "subheading",
        text: "Regex constraints",
      },
      {
        kind: "paragraph",
        text: "A regex constraint starts with a pattern and converts it into a non-deterministic finite automaton (NFA). It then uses subset construction to turn that NFA into a deterministic finite automaton (DFA). Each DFA state represents the set of NFA states the pattern could be in after reading the characters seen so far.",
      },
      {
        kind: "figure",
        variant: "regex",
        caption:
          "The regex path is a compilation problem: pattern to NFA, NFA to DFA, then character-level transitions checked one token at a time.",
      },
      {
        kind: "paragraph",
        text: "The DFA works on characters, but generation works on tokens. For each candidate token, TCD decodes the token to text and asks whether the entire string can be consumed from the current DFA state. A token such as `true` might advance several transitions at once. If every character is accepted, the token is valid. TCD performs this check on a copy of the state and commits the advance only after the token is selected.",
      },
      {
        kind: "paragraph",
        text: "The supported regex grammar is intentionally small: literals, concatenation, alternation, grouping, and Kleene star. TCD does not support character classes, `+`, `?`, anchors, or escapes. That is enough to demonstrate the mechanism, but it is not a complete regular-expression implementation.",
      },
      {
        kind: "subheading",
        text: "JSON Schema constraints",
      },
      {
        kind: "paragraph",
        text: "The JSON path uses an incremental parser rather than an automaton. The parser tracks where it is in JSON syntax: inside an object, waiting for a key, after a colon, inside a value, between array elements, and so on. A stack of parser contexts handles nesting.",
      },
      {
        kind: "paragraph",
        text: "The schema layer sits on top of that parser. It knows which properties are expected, what types they should have, and which fields are still required. When a new object or array begins, the parser pushes a new context. When one ends, it pops back to the parent. The constraint state therefore combines syntax and schema information.",
      },
      {
        kind: "figure",
        variant: "parser",
        caption:
          "An incremental parser tracks the current position in the JSON grammar. Schema context determines which keys, values, and closing tokens are acceptable.",
      },
      {
        kind: "paragraph",
        text: "For every candidate token, TCD asks whether the parser and schema state can consume the token's decoded text. This is a non-mutating query: the real state is only advanced after a token is selected. That separation matters because a rejected candidate must not leave the parser half-updated.",
      },
      {
        kind: "table",
        caption:
          "The JSON Schema subset TCD implements. This is intentionally much smaller than the full specification.",
        head: ["Supported", "Not supported"],
        rows: [
          [
            "Objects, arrays, strings, integers, booleans, and nested structures",
            "Floats and `number` schemas",
          ],
          [
            "`enum`, required properties, and expected properties",
            "`anyOf`, `allOf`, and `oneOf`",
          ],
          [
            "Integer and string minimum and maximum bounds",
            "`pattern` validation and tuple schemas",
          ],
        ],
      },
    ],
  },
  {
    id: "tokenisation",
    number: "05",
    title: "The tokenisation complication",
    blocks: [
      {
        kind: "paragraph",
        text: "A token is not a character. Depending on the tokenizer, one token might represent a single brace, a space, a word, punctuation, or a longer piece of text. The model's vocabulary is a list of those pieces, not a list of ASCII symbols.",
      },
      {
        kind: "paragraph",
        text: "This breaks the simplest version of the idea. If every token were one character, the constraint could check one transition per token. Instead, it has to consider the complete decoded text represented by a candidate token. Checking only the first character is not sufficient: a token may contain several characters, and the remaining characters must also be legal from the current state.",
      },
      {
        kind: "paragraph",
        text: "TCD uses a token index to connect token IDs to decoded token text. It groups entries by first character so that the constraint does not have to test the entire vocabulary for every generation step. String content is a special case: almost any character can appear inside a JSON string, so the index falls back to considering all relevant entries. Special tokens are excluded from the candidate set.",
      },
      {
        kind: "figure",
        variant: "tokenizer",
        caption:
          "Each candidate token is decoded to text before it is checked. A token may advance the constraint by more than one transition.",
      },
      {
        kind: "paragraph",
        text: "There is another subtlety: tokenizers are context-sensitive. TCD decodes tokens in isolation, without adding special tokens, to determine their text. For most purposes this is a reasonable approximation, but some tokenizers produce text that depends on surrounding whitespace or byte-level details. That is one reason token-level constraints need careful handling.",
      },
      {
        kind: "paragraph",
        text: "The important point is that the constraint consumes text, while the model emits token IDs. The token index is the bridge between those two representations. Without that bridge, a constraint can look correct at the character level and still accept or reject the wrong tokens.",
      },
    ],
  },
  {
    id: "lessons",
    number: "06",
    title: "What I learned building it",
    blocks: [
      {
        kind: "paragraph",
        text: "The part I underestimated was not the masking. Masking is a few lines of code. The hard part is deciding whether a candidate token is legal without corrupting the current state when it is not.",
      },
      {
        kind: "paragraph",
        text: "The clean abstraction turned out to be query and commit. A constraint needs to answer a question about a candidate token without committing to it, and then commit exactly once after the decoder selects it. Once I separated those two operations, the rest of the generation loop became much easier to reason about.",
      },
      {
        kind: "paragraph",
        text: "My first version cloned parser state with `copy.deepcopy` for every candidate. It was simple and correct, but expensive. The implementation now uses a handwritten `_clone()` for the parser states involved in candidate validation. The check still runs on a copy, so a rejected candidate cannot mutate the real state, but the copy is cheaper to create.",
      },
      {
        kind: "paragraph",
        text: "Handling partial JSON prefixes was most of the work. The parser is rarely at a clean boundary. It might have read a key but not its colon, part of a string, a negative sign, or the first digit of an integer. Every one of those intermediate states has to answer the same question: which next characters are legal?",
      },
      {
        kind: "paragraph",
        text: "Tokenisation is where the abstraction leaks. It is tempting to think of constrained decoding as a character-level problem with a token-shaped wrapper. But the wrapper is part of the problem. The tokenizer determines what text a candidate actually represents, and the constraint has to treat the entire piece as one step.",
      },
      {
        kind: "paragraph",
        text: "I also came away with a clearer sense of what a local validity check does and does not guarantee. It can keep generation inside the grammar at every step. It cannot promise that every locally legal choice will eventually reach a complete valid output. Those are different properties, and conflating them makes constrained decoding sound more powerful than it is.",
      },
    ],
  },
  {
    id: "limitations",
    number: "07",
    title: "Limitations",
    blocks: [
      {
        kind: "paragraph",
        text: "TCD is an educational implementation, not a production system. Its scope is deliberately small, and several limitations follow directly from that choice.",
      },
      {
        kind: "list",
        items: [
          "It supports a subset of regex and a subset of JSON Schema, not the complete specifications.",
          "It does not perform unrestricted global lookahead or backtracking to guarantee that every locally valid choice can lead to a complete output.",
          "A token being consumable from the current state does not prove that a complete valid sequence exists from that point.",
          "Token text is obtained by decoding tokens in isolation, which can differ from contextual tokenisation for some tokenizers.",
          "Performance depends on the model, hardware, tokenizer, and the cost of constraint checking.",
          "Generation can still stop at the token limit before the structure is complete.",
        ],
      },
      {
        kind: "paragraph",
        text: "These are not footnotes. They define the boundary of what the project can claim. The goal was to make the mechanics visible, and part of making them visible is showing where the simple version stops.",
      },
    ],
  },
  {
    id: "experiments",
    number: "08",
    title: "Experiments and benchmarks",
    blocks: [
      {
        kind: "paragraph",
        text: "The repository includes an exploratory benchmark. It is small enough to report in full: Qwen2.5-0.5B-Instruct running on CPU, five tasks, five runs per task, three approaches, and a maximum of 100 generated tokens.",
      },
      {
        kind: "table",
        caption:
          "Strict raw-output validation. Outputs must match the schema exactly as returned, without post-processing.",
        head: ["Approach", "Schema-valid outputs", "Mean latency"],
        align: ["left", "right", "right"],
        rows: [
          ["Normal prompting", "7/25 (28%)", "9.21s"],
          ["Validation with retries", "10/25 (40%)", "25.12s"],
          ["TCD constrained decoding", "19/25 (76%)", "27.86s"],
        ],
      },
      {
        kind: "paragraph",
        text: "That table needs a caveat. Normal prompting and retry outputs frequently included Markdown code fences around the JSON. After stripping those fences before validation, normal prompting produced 23/25 schema-valid outputs (92%) and validation with retries produced 24/25 (96%). TCD remained at 19/25 (76%).",
      },
      {
        kind: "paragraph",
        text: "The strict comparison is therefore not fully apples-to-apples. A real application could strip code fences before parsing, and doing so changes the result substantially. TCD's advantage in this run is strict compliance, not speed or universal accuracy. It was also slower: a mean latency of 27.86 seconds, or approximately 1.53 tokens per second, and six constrained runs were truncated at the token limit.",
      },
      {
        kind: "paragraph",
        text: "This is an exploratory result, not a general benchmark claim. The model, hardware, tokenizer, task set, and constraint-checking overhead all matter. The reasonable conclusion is narrower: in this small CPU experiment, constraint enforcement improved strict schema compliance, while adding latency and still failing to complete every run.",
      },
      {
        kind: "paragraph",
        text: "The full methodology and committed results are available in the project: [benchmark documentation](" +
          siteConfig.benchmarkDocsUrl +
          ") and [raw results](" +
          siteConfig.benchmarkResultsUrl +
          ").",
      },
    ],
  },
  {
    id: "conclusion",
    number: "09",
    title: "Conclusion",
    blocks: [
      {
        kind: "paragraph",
        text: "Building TCD changed how I think about structured generation. A JSON Schema is not only a validator at the end of the pipeline; it can become a state machine that the decoder walks alongside the model. The tokenizer is not an implementation detail; it determines what a single generation step actually means. And logit masking is only one line of code once the constraint can answer the hard question.",
      },
      {
        kind: "paragraph",
        text: "The mental model I came away with is a negotiation between three representations: the model's probability distribution over tokens, the tokenizer's mapping from token IDs to text, and the formal language's current state. Constrained decoding is the process of keeping those three representations in agreement, one token at a time.",
      },
      {
        kind: "paragraph",
        text: "TCD is small, but that is what makes it useful as a learning tool. It makes the negotiation visible. The source is available on GitHub at [" +
          siteConfig.githubUrl.replace("https://", "") +
          "](" +
          siteConfig.githubUrl +
          ").",
      },
    ],
  },
];
