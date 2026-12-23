# Model card — EvidenceSignal LR v1

## Intended use

EvidenceSignal LR v1 estimates whether a sentence containing an exact skill mention describes demonstrated work. It is one component inside ProofPath AI's evidence-grounding pipeline.

It is intended for student self-review and coaching. It is **not** a hiring model, candidate ranker, resume filter, or prediction of recruiter behavior.

## Model details

| Field | Value |
|---|---|
| Model family | Binary logistic regression |
| Training examples | 24 synthetic labeled snippets |
| Input features | Action, metric, scope, weak language, list shape, context length |
| Output | Probability of demonstrated evidence |
| Decision threshold | 68% |
| Runtime | Deterministic, in-browser TypeScript |
| External inference API | None |

The learned probability cannot establish proof on its own. ProofPath also requires an exact ontology match and uses token boundaries, adjacent-skill handling, and abstention rules.

## Evaluation

The model is evaluated through the complete decision pipeline on 32 held-out synthetic cases:

- Precision: **100%**
- Recall: **94%**
- F1: **97%**
- False positives: **0**

These metrics describe one narrow classification task. They do not represent hiring success or performance on real applicant populations.

## Privacy

Training data is synthetic. At inference time, resume and job-description text remain in the browser. This classifier sends nothing to a model provider or server. The separate AI draft feature sends one resume line when the user clicks its button.

## Limitations

- English action language only
- Curated ontology focused on software, data, cloud, and AI roles
- Exact skill mentions required; paraphrases may be missed
- Synthetic training and evaluation data
- No demographic fairness study yet because the model has not been tested on a consented real-user dataset

## Safety posture

False positives are treated as more harmful than false negatives. A vague real achievement may stay Claim only, but the system should not label a list item or adjacent technology as demonstrated proof. Known misses are surfaced in the interface rather than hidden.

## Owner

Vishwanth Vulli · [vullivishwanth@gmail.com](mailto:vullivishwanth@gmail.com)

