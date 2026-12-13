import { siteConfig } from "@/lib/site";

export type ArticleFigureVariant =
  | "pipeline"
  | "masking"
  | "regex"
  | "parser"
  | "tokenizer";

export type ArticleProjectLink = {
  label: string;
  href: string;
  description: string;
  meta: string;
};

export type ArticleBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "subheading"; text: string }
  | { kind: "list"; ordered?: boolean; items: string[] }
  | { kind: "code"; language: string; code: string; caption?: string }
  | { kind: "figure"; variant: ArticleFigureVariant; caption: string }
  | { kind: "note"; label: string; text: string }
  | { kind: "project-links"; links: ArticleProjectLink[] }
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
        kind: "subheading",
        text: "What the constraint changes",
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
        text: "This is different from asking the model to behave. A prompt is part of the context, and it influences the model's distribution; it cannot make a particular token impossible. A constraint operates on the distribution itself. If a token cannot be consumed by the current constraint state, softmax gives it zero probability.",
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
        text: "TCD implements the decoding loop explicitly rather than hiding it behind `model.generate()`. The constraint participates after the model has produced scores and before a token is selected.",
      },
      {
        kind: "list",
        ordered: true,
        items: [
          "**Model:** receives the prompt and the output generated so far.",
          "**Model:** produces one logit for every token in the vocabulary.",
          "**Constraint:** returns the token IDs that can continue the current constraint state.",
          "**Decoder:** builds an additive mask, leaving valid logits unchanged and replacing every other logit with negative infinity (`-inf`).",
          "**Decoder:** applies softmax with temperature over the masked logits.",
          "**Decoder:** samples one token ID and appends its decoded text to the output.",
          "**Constraint:** consumes the selected token and advances its state.",
          "**Decoder:** passes the token back through the model and repeats until the constraint is complete or the token limit is reached.",
        ],
      },
      {
        kind: "figure",
        variant: "pipeline",
        caption:
          "The model scores the full vocabulary. The constraint filters token IDs, and the decoder masks, renormalises, samples, and advances the constraint state.",
      },
      {
        kind: "subheading",
        text: "Masking, not rescoring",
      },
      {
        kind: "paragraph",
        text: "The masking step is deliberately small. TCD builds a mask with `0` at valid token IDs and `-inf` everywhere else, then adds it to the logits. Addition is enough: adding `-inf` produces `-inf`, while adding zero leaves a valid logit unchanged.",
      },
      {
        kind: "code",
        language: "python",
        code: `next_logits = outputs.logits[0, -1]

if constraint is not None:
    allowed_token_ids = constraint.valid_token_ids()
    if not allowed_token_ids:
        raise ValueError("constraint has no valid next token IDs")
    mask = torch.full_like(next_logits, float("-inf"))
    mask[allowed_token_ids] = 0
    next_logits = next_logits + mask

probs = F.softmax(next_logits / temperature, dim=-1)
next_token_id = torch.multinomial(probs, num_samples=1).item()`,
        caption:
          "Excerpt from `Decoder.generate` in `decoder.py`. The mask is added to a copy of the logits; the model's valid scores are not recomputed.",
      },
      {
        kind: "paragraph",
        text: "Negative infinity is a convenient sentinel because it survives softmax cleanly. `exp(-inf)` is zero, so masked tokens receive exactly zero probability. The valid logits are not set to zero, and they are not re-scored. They keep their original values. Softmax then renormalises the distribution over the valid tokens, which changes their relative probabilities compared with the unconstrained distribution.",
      },
      {
        kind: "figure",
        variant: "masking",
        caption:
          "An illustrative first-token candidate set. A higher-scoring token can still be removed, because masking changes the support of the distribution rather than its ordering.",
      },
      {
        kind: "subheading",
        text: "A local check, not a proof",
      },
      {
        kind: "paragraph",
        text: "A token being valid means that it can be consumed from the current constraint state. It does not prove that a complete valid sequence remains reachable from that point. A JSON prefix can be legal now and still lead to a dead end later. TCD does not perform unrestricted global lookahead or backtracking, so its check is local to the current state.",
      },
      {
        kind: "paragraph",
        text: "Two other behaviours are visible in the loop. If `valid_token_ids()` returns an empty list, the decoder raises `ValueError` instead of sampling from an empty distribution. If the constraint is not complete before `max_tokens`, generation stops with a truncated output. Constrained decoding narrows the next choice; it does not by itself guarantee completion.",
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
        text: "TCD has two constraint paths: regular expressions and a subset of JSON Schema. Both answer the same question through a common interface. A constraint can be bound to a tokenizer, list the token IDs that are valid right now, consume a selected token, and report whether the output is complete.",
      },
      {
        kind: "paragraph",
        text: "That interface keeps the decoder generic. The generation loop does not need to know whether an automaton or a JSON parser is underneath. It only needs the current set of valid token IDs. Candidate validation is a query: the real constraint state advances only after the decoder selects a token.",
      },
      {
        kind: "subheading",
        text: "Regex constraints",
      },
      {
        kind: "paragraph",
        text: "`RegexConstraint` compiles its pattern when the constraint is created. A recursive-descent parser turns the supported regex grammar into a Thompson NFA, and subset construction turns that NFA into a DFA. The tokenizer is attached later, in `bind()`, because the tokenizer belongs to the decoder rather than the pattern.",
      },
      {
        kind: "figure",
        variant: "regex",
        caption:
          "The regex path is a compilation pipeline. The pattern is parsed into an NFA with epsilon branches, then converted into a DFA whose current state is all the regex matcher needs to track.",
      },
      {
        kind: "paragraph",
        text: "For the pattern `yes|no`, the resulting DFA starts in `q0`. Reading `y` moves to `q1`, then `e` to `q4`, then `s` to `q5`. Reading `n` moves from `q0` to `q2`, then `o` to `q3`. States `q3` and `q5` are accepting. There is no transition out of either accepting state, so an extra character is rejected.",
      },
      {
        kind: "paragraph",
        text: "At each generation step, the constraint asks the DFA for its outgoing symbols and asks the token index for vocabulary entries that start with one of those symbols. Each candidate's full decoded text is then checked by walking the DFA from the current state without changing it. A token such as `yes` advances three transitions; `yess` fails at the second `s`.",
      },
      {
        kind: "paragraph",
        text: "The subtle case is a token that can be consumed but does not complete the pattern. After the start state, `ye` is a legal candidate because it ends in state `q4`; it is not accepting, but generation can continue with a token beginning with `s`. `is_complete()` becomes true only in `q3` or `q5`. This is what local validity means in practice.",
      },
      {
        kind: "code",
        language: "python",
        code: `def _can_consume(self, text: str) -> bool:
    state = self.dfa.current_state
    for symbol in text:
        state = self.dfa.transitions.get(state, {}).get(symbol)
        if state is None:
            return False
    return True`,
        caption:
          "Excerpt from `RegexConstraint` in `constraints/regex.py`. The check walks the entire token text without mutating `self.dfa.current_state`.",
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
        text: "The JSON path compiles a schema dictionary into a small set of frozen schema nodes, then drives an incremental parser. The compiler accepts only the supported keywords and raises `SchemaError` for everything else, rather than silently ignoring constraints it cannot enforce.",
      },
      {
        kind: "paragraph",
        text: "The parser tracks two things at once: where it is in JSON syntax and which schema applies there. Structural contexts live on a stack. Each object frame records its schema, the properties already seen, and the property currently pending. A single active value handles strings, numbers, and literals such as `true`, `false`, and `null`.",
      },
      {
        kind: "paragraph",
        text: "When an object or array begins, the parser pushes a frame. When one closes, it checks required properties and pops back to the parent. Arrays use one `items` schema for every element. A property value is checked against the schema for that property, so nesting is represented directly by the stack.",
      },
      {
        kind: "figure",
        variant: "parser",
        caption:
          "After parsing `{\"user\": {`, the stack holds two object frames. The inner object is waiting for a key or a closing brace; a closing brace would fail because `name` is still required.",
      },
      {
        kind: "paragraph",
        text: "Object keys get additional treatment when `additionalProperties` is `false`. As a key is typed, its prefix must match at least one unused declared property. The completed key must be declared and not already seen. Without that prefix check, a locally valid initial character could lead into a key the schema does not allow.",
      },
      {
        kind: "paragraph",
        text: "Candidate validation uses the same query-and-commit pattern as regex. Outside the ordinary string fast path, `can_consume()` clones the parser, consumes the candidate text on the clone, and discards the clone. `consume()` applies the token to a clone and copies the result back only after every character succeeds, so a rejected candidate cannot leave the parser half-updated.",
      },
      {
        kind: "code",
        language: "python",
        code: `def consume(self, text: str) -> None:
    candidate = self._clone()
    for char in text:
        candidate._consume_char(char)
    self.__dict__.update(candidate.__dict__)`,
        caption:
          "Excerpt from `JsonParserState` in `json_parser/state.py`. Consumption is atomic: an exception during a candidate leaves the original parser untouched.",
      },
      {
        kind: "paragraph",
        text: "Schema checks also depend on where the parser is. Expected types are checked when a value starts. Integer bounds, string lengths, and enum membership are checked when a value completes. Required properties are checked when an object closes. A completed number at the root can therefore be complete even though the input ends without a closing delimiter.",
      },
      {
        kind: "table",
        caption:
          "The JSON Schema subset TCD implements. This is intentionally much smaller than the full specification.",
        head: ["Supported", "Not supported"],
        rows: [
          [
            "Objects, arrays with one `items` schema, strings, integers, booleans, null, and nested values",
            "Floats and `number` schemas",
          ],
          [
            "`properties`, `required`, boolean `additionalProperties`, and `enum`",
            "`oneOf`, `anyOf`, `allOf`, and `pattern`",
          ],
          [
            "Integer `minimum` and `maximum`; string `minLength` and `maxLength`",
            "Tuple arrays, multiple item schemas, and other schema keywords",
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
        text: "TCD uses a `TokenIndex` to connect token IDs to decoded token text. It skips special tokens, decodes every other vocabulary ID, and groups the entries by their first character. That grouping is what lets a regex constraint look up candidates by the DFA's outgoing symbols instead of testing the entire vocabulary on every step.",
      },
      {
        kind: "code",
        language: "python",
        code: `text = tokenizer.decode(
    [token_id],
    skip_special_tokens=False,
    clean_up_tokenization_spaces=False,
)
if not text:
    continue`,
        caption:
          "Excerpt from `TokenIndex` in `constraints/token_index.py`. Each vocabulary ID is decoded without adding special tokens or applying cleanup.",
      },
      {
        kind: "paragraph",
        text: "String content is a deliberate exception. Almost any non-control character can appear inside a JSON string, so the parser reports an open-ended valid set. The token index then returns all cached entries and the parser checks each candidate. Special tokens are excluded from the index before any of this happens.",
      },
      {
        kind: "figure",
        variant: "tokenizer",
        caption:
          "Candidate tokens are decoded to text and checked against the current DFA state. `yes` can complete the pattern in one generation step; `ye` can continue it but is not complete.",
      },
      {
        kind: "paragraph",
        text: "There is another subtlety: tokenizers are context-sensitive. TCD decodes tokens in isolation, without adding special tokens or applying cleanup, to determine their text. For most purposes this is a reasonable approximation, but some tokenizers produce text that depends on surrounding whitespace or byte-level details. That is one reason token-level constraints need careful handling.",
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
        text: "Building TCD changed how I think about structured generation. A JSON Schema is not only a validator at the end of the pipeline; it can become a state machine that the decoder walks alongside the model. The tokenizer is not an implementation detail; it determines what a single generation step actually means. And logit masking is only one line of code once the constraint can answer the hard question.",
      },
      {
        kind: "paragraph",
        text: "The hardest part was not the masking. It was deciding whether a candidate token could be consumed from the current state without changing that state. TCD uses a query-and-commit pattern: validate on a copy, then commit exactly once after the decoder has selected the token.",
      },
      {
        kind: "paragraph",
        text: "Even with that pattern, practical details kept surfacing. These were the ones that mattered most:",
      },
      {
        kind: "list",
        items: [
          "**Multi-character tokens:** a single token can cover several grammar transitions, so every character in its decoded text has to be checked.",
          "**Vocabulary size:** indexing more than 150,000 tokens and decoding each entry is real setup work, not a rounding error.",
          "**Non-mutating validation:** a rejected candidate must not leave the parser half-updated.",
          "**State copies:** cloning parser state for every candidate is correct but expensive; TCD uses a handwritten clone for the mutable frames.",
          "**Special tokens:** multiple EOS IDs and other special entries have to be excluded before token text is considered.",
          "**Overhead:** constraint setup and checking need to be measured separately from model latency.",
        ],
      },
      {
        kind: "paragraph",
        text: "If I continued, I would focus on completion-aware decoding: pruning prefixes that cannot reach a valid completion, rather than only rejecting the next illegal token. That would make cases where a locally valid prefix leads to a dead end much less likely. I would also cache the token index, add prefix pruning for enums, keys, and length bounds, expand the JSON Schema and regex subsets, improve parser-state management, and run a larger benchmark across more models and tasks.",
      },
      {
        kind: "paragraph",
        text: "TCD is not production-ready, and I would not present it as a replacement for established libraries. It is a small system for seeing the mechanics: the model's distribution, the tokenizer's text, and the constraint's state moving together one token at a time. Building it gave me a much more concrete understanding of where the control actually lives, and where it stops.",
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
          "The regex engine supports literals, concatenation, alternation, grouping, and Kleene star only. Character classes, `+`, `?`, anchors, and escapes are not implemented.",
          "The JSON path accepts strings, integers, booleans, null, objects, and arrays with one `items` schema. Floats, combinators, `pattern`, tuples, and multiple item schemas are outside the subset.",
          "The constraint checks the current state. It does not perform unrestricted global lookahead or backtracking, so a locally valid choice can still lead to a dead end.",
          "Token text is obtained by decoding tokens in isolation, which can differ from contextual tokenisation for some tokenizers.",
          "String and integer bounds are checked when a value completes. A token can be locally consumable and still push a value past its final bound before the closing quote or delimiter fails.",
          "If no token can continue the current state, `Decoder.generate` raises `ValueError` rather than producing a partial result.",
          "Generation can still stop at the token limit before the structure is complete, and the decoder has no streaming interface.",
          "The implementation runs on CPU and is intended for tracing and experiments, not for production throughput.",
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
        text: "All six constrained failures were truncations, not completed outputs that violated the schema. Every constrained output that reached the completion check was schema-valid. That is a useful distinction: the constraint did its local job, but the token budget ran out before the document was finished.",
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
        text: "TCD is small, but that is what makes it useful as a learning tool. It makes the negotiation visible, and it makes the limits of a local constraint check concrete.",
      },
    ],
  },
  {
    id: "explore",
    number: "10",
    title: "Explore the project",
    blocks: [
      {
        kind: "paragraph",
        text: "The repository contains the decoder, the constraint implementations, runnable examples, and the benchmark tooling. The results below are the committed outputs from the experiment described above, not new measurements.",
      },
      {
        kind: "project-links",
        links: [
          {
            label: "Source code",
            href: siteConfig.githubUrl,
            description: "The Python implementation, tests, examples, and docs.",
            meta: "GitHub",
          },
          {
            label: "Release",
            href: siteConfig.releaseUrl,
            description: "Versioned releases and release notes.",
            meta: "GitHub",
          },
          {
            label: "Benchmark methodology",
            href: siteConfig.benchmarkDocsUrl,
            description: "Tasks, prompts, validation rules, and measurement details.",
            meta: "Docs",
          },
          {
            label: "Raw benchmark results",
            href: siteConfig.benchmarkResultsUrl,
            description: "Committed model outputs and analyzer results.",
            meta: "Data",
          },
        ],
      },
      {
        kind: "paragraph",
        text: "Outside the repository, I write about software, systems, and AI on [X (@ayoseed)](" +
          siteConfig.author.xUrl +
          ").",
      },
    ],
  },
];
