# ProofPath AI

**Know what your resume proves—before a recruiter decides.**

[Try the live product](https://proofpath-ai.saitejavulli11.chatgpt.site)

I built ProofPath AI because keyword-matching tools can tell a student what is missing, but not what their resume can honestly defend. ProofPath maps a target role to exact resume evidence, separates demonstrated work from unsupported claims, and turns gaps into practical next steps. It never rewrites a gap as experience the candidate does not have.

**Builder:** Vishwanth Vulli · [vullivishwanth@gmail.com](mailto:vullivishwanth@gmail.com)

## The problem

Students are often pushed toward two bad choices: undersell real work or copy polished claims they cannot explain in an interview. ProofPath creates a third path by answering one narrow, high-trust question:

> What does this resume actually prove for this specific role?

The product is local-first. The analysis runs in the browser and needs no account or API key. One optional feature, the AI draft, sends a single resume line to a language model when the user clicks its button. Nothing is stored.

## What works today

- Requirement extraction across languages, frameworks, data, cloud, AI, and engineering practices
- Priority classification for must-have, core, and nice-to-have requirements
- Four evidence verdicts: **Proven**, **Claim only**, **Adjacent**, and **Gap**
- A hybrid AI pipeline: skill ontology plus a locally trained logistic evidence classifier
- Weighted fit, must-have coverage, evidence health, and calibrated confidence
- Exact evidence excerpts and a plain-language reason for every verdict
- Claim guardrails, a prioritized seven-day proof plan, and grounded interview questions
- Exportable Markdown evidence report
- Built-in evaluation on 32 held-out labeled cases, separate from 24 training examples
- Empty-input, weak-input, token-boundary, and unsupported-requirement handling
- Joins bullets that a PDF copy split over several lines
- Optional AI drafts for weak bullets, with a check that blocks invented numbers and skills
- Responsive and keyboard-accessible UI

## How the AI works

```mermaid
flowchart LR
  A[Resume + role] --> B[Requirement ontology]
  B --> C[Evidence features]
  C --> D[Local logistic model]
  D --> E[Safety gates]
  E --> F[Evidence map + plan]
```

The classifier uses six inspectable signals: action language, metrics, scope, weak-language cues, list shape, and context length. Its output is combined with exact skill matching, token boundaries, adjacent-skill mapping, and a documented 68% decision threshold. The bounded planner can only consume structured evidence statuses, so it cannot silently promote a missing skill into candidate experience.

Read the [architecture](docs/ARCHITECTURE.md), [model card](docs/MODEL_CARD.md), [evaluation](docs/EVALUATION.md), and [failure log](docs/FAILURE_LOG.md).

## Evaluation

```bash
npm run test:evaluation
```

Current held-out result:

| Cases | Precision | Recall | F1 | False positives |
|---:|---:|---:|---:|---:|
| 32 | 100% | 94% | 97% | 0 |

The 32 synthetic test cases are never used to fit the classifier. They include the `Java` / `JavaScript` token-boundary collision, adjacent databases and cloud tools, missing evidence, and deliberately weak wording.

One conservative miss remains visible: “Worked with PostgreSQL” stays **Claim only** because it has no concrete action or outcome. In a career product, I prefer that false negative to invented proof.

## Optional AI drafts

The action plan can ask a language model to rewrite a weak bullet. The server then checks the draft against the original line. It blocks a draft that adds a number or a listed skill the student did not write, and it requires a blank such as `[what you built]` when the line describes no work.

The check knows only the skills in the ontology, so students should still read every draft.

To turn it on, copy `.env.example` to `.env.local` and set `LLM_BASE_URL`, `LLM_API_KEY` and `LLM_MODEL`. Any provider with an OpenAI-compatible chat completions API works. Without these values, the feature stays hidden.

## Run locally

```bash
npm ci
npm run dev
```

Then open http://localhost:3000. Run every check with:

```bash
npm test
```

## Repository map

```text
app/page.tsx           Product UI and interactions
app/globals.css        Responsive visual system
app/api/draft          Optional AI draft endpoint
lib/engine.ts          Ontology, classifier, planner, and evaluation cases
lib/grounding.ts       Checks AI drafts against the original line
scripts/evaluate.mjs   Evaluation regression guard
docs/MODEL_CARD.md     Model purpose, data, metrics, and limits
docs/PITCH.md          Timed five-minute demo script
docs/                  Architecture, evaluation, and failure notes
```

## Responsible-AI choices

1. **Ground every verdict.** Each match includes the resume sentence that caused it.
2. **Prefer abstention.** Unknown or weak input produces a warning, not a confident narrative.
3. **Do not fabricate.** Missing skills stay gaps; adjacent skills remain explicitly adjacent.
4. **Measure a narrow task honestly.** Evaluation reports what the synthetic set measures—and what it does not.
5. **Keep personal data local.** The analysis sends nothing. The optional AI draft sends one line, only on click.

## Limits and next steps

- The ontology focuses on common software, data, and AI roles; other domains can have lower recall.
- The MVP accepts plain text, so formatting from PDF or DOCX resumes is not evaluated.
- Training and evaluation examples are synthetic. A production study needs consented, anonymized resumes and independent human labels.
- The fit score is a coaching signal, not a hiring probability or recruiter prediction.
- A compact semantic encoder could improve paraphrase recall, but only behind the same grounding and abstention gates.

## Razorpay AI Buildathon 2026

ProofPath AI was built for the **Open Track**: a real student problem, a working AI product, measurable evidence, explicit reliability choices, and a documented failure loop.

MIT licensed. Synthetic demo data only.
