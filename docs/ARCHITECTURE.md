# Architecture

## System goal

ProofPath AI answers one bounded question: **which requirements in a target role are supported by evidence in the candidate's resume?** It does not invent resume claims or predict whether someone will be hired.

## Processing pipeline

1. **Input guard**
   - Requires meaningful resume and job-description text.
   - Caps resume input at 16,000 characters and role input at 12,000 characters.
   - Abstains when no supported requirements are found.

2. **Requirement parser**
   - Normalizes punctuation and whitespace.
   - Uses a curated ontology of common software, data, cloud, and AI skills.
   - Resolves aliases such as `Postgres` → `PostgreSQL` and `K8s` → `Kubernetes`.
   - Uses sentence-level cues to classify must-have, core, and nice-to-have priority.

3. **Evidence feature builder**
   - Uses token boundaries, preventing `Java` from matching `JavaScript`.
   - Extracts the sentence containing each exact skill mention.
   - Creates six normalized features: action language, measurable outcome, scope, weak-language cues, list shape, and context length.
   - Keeps adjacent technologies explicit instead of treating them as exact proof.

4. **Hybrid evidence decision**
   - Runs a deterministic logistic classifier trained in the browser codebase on 24 labeled examples.
   - Applies a documented 68% threshold for a **Proven** verdict.
   - Combines probability with hard safety gates: an exact skill mention is required, and a weak skills-list mention cannot become proof by probability alone.
   - Returns Proven, Claim only, Adjacent, or Gap with confidence and a plain-language reason.

5. **Bounded planner**
   - Applies weights: must-have 1.5, core 1.0, nice-to-have 0.6.
   - Applies evidence credits: proven 1.0, claim 0.58, adjacent 0.36, gap 0.
   - Builds guardrails from weak claims and gaps.
   - Generates at most three improvement actions and three interview questions.

6. **Local report surface**
   - Renders the evidence table, action plan, and held-out evaluation.
   - Exports the current analysis as Markdown.
   - Sends no resume data to a server.

7. **Optional AI draft**
   - Sends one resume line and one skill to `/api/draft` when the user clicks.
   - The server calls the configured language model, then `lib/grounding.ts` checks the reply.
   - Drafts with new numbers or new ontology skills are blocked. A line with no action needs a `[blank]`.
   - Limits each client to 8 drafts a minute per server instance.

## Trust boundaries

| Boundary | Choice | Reason |
|---|---|---|
| Browser → network | None for analysis; one line for an AI draft, on click | Keep sensitive candidate data local |
| Language model → user | Draft must pass the grounding check | Prevent invented experience |
| Parser → classifier | Supported ontology + exact mention | Prevent unrelated context from becoming evidence |
| Classifier → verdict | 68% threshold + safety gates | Preserve precision and inspectability |
| Verdict → planner | Structured statuses only | Prevent the planner from inventing experience |
| Score → user | Evidence sentence + reason | A score without an explanation is not actionable |

## Why is the verdict not made by a large API model?

The ontology gives exact, debuggable requirement matching. The small logistic classifier learns the shape of a credible evidence sentence without exposing resume text to a remote service. Safety rules then bound what the statistical output is allowed to claim.

This is intentionally modest AI. It is fast, reproducible, inspectable, and appropriate for a high-trust career workflow. The tradeoff is lower paraphrase recall than an embedding or language model.

## Complexity

For `S` supported skills and `N` input characters, extraction is approximately `O(S × N)` with a small bounded ontology. Classifier inference is constant-time per matched sentence because it uses six features. The demo runs in milliseconds and requires no model download.

