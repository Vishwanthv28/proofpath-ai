# Five-minute pitch — Vishwanth Vulli

Use this as a speaking guide, not a script you read word-for-word. Keep your camera visible for the first and final 10 seconds. Aim for **4:40–4:55** so the recording never crosses five minutes.

## 0:00–0:35 — The problem

**Screen:** Product title, then the two input panels.

“Hi, I’m Vishwanth Vulli, and I built ProofPath AI.

A resume can match every keyword in a job description and still fall apart in an interview. That is the problem I wanted to solve. Most tools tell students what words are missing or generate a more polished bullet. ProofPath asks a more honest question: for this exact role, what can my resume actually prove?”

## 0:35–1:10 — The product

**Screen:** Keep the demo resume and role visible.

“A candidate pastes a resume and a target job description. This demo uses work from my OrderFlow project, so the evidence is concrete: Java, Spring Boot, Kafka, Docker, and React.

The analysis runs inside the browser. There is no account, and the analysis sends no resume text to a server. That privacy choice matters because resumes contain personal data.”

Click **Show me the proof**.

## 1:10–2:10 — Show the complete workflow

**Screen:** Score cards, then the evidence table.

“Instead of one unexplained match score, ProofPath shows four signals: role alignment, must-have coverage, evidence health, and confidence. I also say clearly that this is a coaching signal, not a hiring prediction.

Every requirement receives one of four verdicts: Proven, Claim only, Adjacent, or Gap. More importantly, each verdict points to the exact sentence that caused it.

Here, Spring Boot is proven because the resume says what I built with it. A technology appearing only in a skills list stays a claim. Kubernetes is a gap, even though Docker is related, because adjacent experience is not the same as proof.”

Open **Action plan**.

“The structured verdicts drive three practical outputs: claims I should not overstate, the highest-return seven-day proof tasks, and interview questions based on this role. A missing skill can become a learning task, but it can never become fabricated past experience.”

Click **Export report**.

“The candidate can export the complete evidence map as Markdown and use it while revising the resume.”

## 2:10–3:15 — Explain the AI

**Screen:** Scroll to **Nothing important is hidden**.

“The system is a hybrid, explainable AI pipeline.

First, a curated ontology extracts supported requirements, resolves aliases such as Postgres and PostgreSQL, and identifies must-have language.

Second, ProofPath builds six features from each evidence sentence: action language, measurable outcomes, project scope, weak-language cues, list shape, and context length.

Third, a logistic classifier trained on 24 labeled examples estimates whether that sentence demonstrates real work. A documented 68 percent threshold and hard grounding rules decide whether the result can become Proven.

Finally, a bounded planner creates the score, guardrails, and next actions from those structured statuses.

I chose a small local model because this is a high-trust decision. I wanted to understand every signal, keep user data private, and reproduce every result. The tradeoff is that exact matching can miss paraphrases, and I document that limitation.”

## 3:15–4:10 — Reliability and failure loop

**Screen:** Open **Reliability test** and point to the metrics and confusion matrix.

“I did not evaluate on the same examples used for training. The product has 24 training examples and 32 separate held-out cases.

On that narrow evidence-classification task, the complete pipeline gets 100 percent precision, 94 percent recall, and 97 percent F1, with zero false positives.

The test includes Java versus JavaScript, MySQL versus PostgreSQL, different cloud providers, adjacent skills, and missing evidence.

I also keep the known miss visible. ‘Worked with PostgreSQL’ stays Claim only because it has no action or outcome. That may be real experience, but ProofPath does not have enough evidence to call it proven. In this product, I would rather ask the student to strengthen one bullet than confidently invent proof.”

## 4:10–4:40 — What changed while building

**Screen:** Return to the evidence table.

“My first version failed in two important ways. Keyword-only scoring overvalued skills lists, and substring matching confused Java with JavaScript. I replaced the first approach with four evidence states and a learned classifier, then added token boundaries and permanent regression cases.

That failure loop is included in the public repository, along with the model card, architecture, evaluation, and automated tests.”

## 4:40–5:00 — Close

**Screen:** Product title or builder section. Turn camera back on.

“ProofPath gives a student something more useful than a prettier resume: an honest map of what they can defend and what to build next.

I built the complete workflow, measured its limits, and deployed it as a working product. I’m Vishwanth Vulli, and this is ProofPath AI. Thank you.”

