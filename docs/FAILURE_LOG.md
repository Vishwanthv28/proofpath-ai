# Failure log and fixes

## 1. Keyword overlap rewarded empty claims

**What broke:** The first version treated a skill in the Skills section as equivalent to project evidence.

**Why it mattered:** A candidate could receive a high score without being able to defend the skill in an interview.

**Fix:** Split matches into Proven, Claim only, Adjacent, and Gap. Proven evidence requires a strong classifier signal plus exact-match safety checks; metrics and repeated evidence raise confidence but cannot create a match by themselves.

## 2. A rule-only engine was too brittle

**What broke:** Handwritten action-verb checks worked on the demo but were technically thin and difficult to extend.

**Why it mattered:** A real AI submission needs measurable generalization, not a long chain of hidden `if` statements.

**Fix:** Added a deterministic logistic classifier trained on 24 separate labeled examples. It learns six inspectable features, while the ontology and hard safety gates preserve grounding. The 32 evaluation cases remain held out.

## 3. Java collided with JavaScript

**What broke:** Naive substring matching could see `java` inside `javascript`.

**Why it mattered:** It created a false positive on a common role comparison.

**Fix:** Normalize text and require token-aware alias boundaries. The held-out regression set includes this collision permanently.

## 4. Missing skills tempted generative filler

**What broke:** A generative-style plan could phrase gaps as if the candidate had already used the technology.

**Why it mattered:** That crosses the line from coaching into resume fabrication.

**Fix:** The planner accepts only structured matcher statuses. Gaps become build recommendations or interview-learning questions, never past-tense experience.

## 5. Weak input produced misleading certainty

**What broke:** Very short or unsupported job descriptions could still produce a numeric result.

**Why it mattered:** A precise-looking `0` can be as misleading as a high score.

**Fix:** Add minimum input checks and an explicit abstention state when no supported requirements are detected.

## 6. Conservative wording lowered recall

**What broke:** “Worked with PostgreSQL” is not promoted to Proven.

**Why it mattered:** The engine misses some real experience when candidates write vague bullets.

**Decision:** Keep the conservative behavior, expose the miss in the reliability panel, and tell the candidate how to improve the bullet with a concrete action and outcome.

