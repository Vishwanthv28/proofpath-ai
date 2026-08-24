# Evaluation

## What is measured

The built-in test measures whether ProofPath labels a requirement **Proven** only when the resume contains the same supported skill connected to a concrete action.

It does **not** measure hiring probability, recruiter preference, overall resume quality, interview performance, or fairness across demographic groups.

## Data separation

- **Training:** 24 synthetic evidence snippets used to fit the logistic classifier
- **Held-out test:** 32 different synthetic, manually labeled cases
- **Test balance:** 16 positive and 16 negative, adjacent, missing, or collision cases
- **Coverage:** languages, frameworks, databases, cloud tools, delivery practices, and AI frameworks

The held-out cases are not used during model fitting or threshold selection in the running application.

Important negative cases include:

- JavaScript resume vs Java requirement
- MySQL resume vs PostgreSQL requirement
- Docker resume vs Kubernetes requirement
- Azure resume vs AWS requirement
- PyTorch resume vs TensorFlow requirement

## Current result

| Metric | Result |
|---|---:|
| Precision | 100% |
| Recall | 94% |
| F1 | 97% |
| False positives | 0 |
| Decision threshold | 68% |

The regression command fails when precision drops below 95%, recall drops below 85%, or false positives exceed one:

```bash
npm run test:evaluation
```

## Known miss

“Worked with PostgreSQL on a student project” is labeled positive by a human but remains **Claim only** because the sentence lacks a concrete action or outcome.

That miss is documented rather than hidden. In this domain, falsely presenting a candidate's claim as demonstrated proof can directly harm trust, so the current threshold favors precision.

## What I would evaluate next

A production study would collect consented, anonymized resumes and job descriptions, use two independent human labelers, report inter-rater agreement, split examples by role family, and publish per-group precision and recall. I would also compare the current hybrid model against an ontology-only baseline to measure the classifier's actual lift.

