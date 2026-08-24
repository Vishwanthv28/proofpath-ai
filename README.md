# ProofPath AI

**Know what your resume proves—before a recruiter decides.**

[Try the live product](https://proofpath-ai.saitejavulli11.chatgpt.site)

I built ProofPath AI because keyword-matching tools can tell a student what is missing, but not what their resume can honestly defend. ProofPath maps a target role to exact resume evidence, separates demonstrated work from unsupported claims, and turns gaps into practical next steps. It never rewrites a gap as experience the candidate does not have.

**Builder:** Vishwanth Vulli · [vullivishwanth@gmail.com](mailto:vullivishwanth@gmail.com)

## The problem

Students are often pushed toward two bad choices: undersell real work or copy polished claims they cannot explain in an interview. ProofPath creates a third path by answering one narrow, high-trust question:

> What does this resume actually prove for this specific role?

The product is local-first. Resume and job-description text stay in the browser; the deployed experience needs no account, API key, paid model, or server-side resume storage.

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

## Run locally

```bash
npm ci
npm run dev
```

Then open the local URL printed by the development server. Run the complete production checks with:

```bash
npm test
```

## Repository map

```text
app/page.tsx           Product UI and interactions
app/globals.css        Responsive visual system
lib/engine.ts          Ontology, classifier, planner, and evaluation cases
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
5. **Keep personal data local.** No resume text is sent to an external service.

## Limits and next steps

- The ontology focuses on common software, data, and AI roles; other domains can have lower recall.
- The MVP accepts plain text, so formatting from PDF or DOCX resumes is not evaluated.
- Training and evaluation examples are synthetic. A production study needs consented, anonymized resumes and independent human labels.
- The fit score is a coaching signal, not a hiring probability or recruiter prediction.
- A compact semantic encoder could improve paraphrase recall, but only behind the same grounding and abstention gates.

## Razorpay AI Buildathon 2026

ProofPath AI was built for the **Open Track**: a real student problem, a working AI product, measurable evidence, explicit reliability choices, and a documented failure loop.

MIT licensed. Synthetic demo data only.
