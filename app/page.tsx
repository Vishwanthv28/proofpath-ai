"use client";

import { useState } from "react";
import DraftCoach from "./draft-coach";
import { AnalysisResult, MODEL_INFO, SAMPLE_JOB, SAMPLE_RESUME, analyzeResume, runEvaluation } from "../lib/engine";

const statusLabels = {
  proven: "Proven",
  claimed: "Claim only",
  adjacent: "Adjacent",
  gap: "Gap",
};

const EVALUATION = runEvaluation();

function ScoreRing({ score }: { score: number | null }) {
  return (
    <div className="score-ring" style={{ "--score": `${(score ?? 0) * 3.6}deg` } as React.CSSProperties}>
      <div>
        <strong>{score ?? "–"}</strong>
        <span>{score === null ? "not scored" : "/100 fit"}</span>
      </div>
    </div>
  );
}

export default function Home() {
  const [resume, setResume] = useState(SAMPLE_RESUME);
  const [job, setJob] = useState(SAMPLE_JOB);
  const [result, setResult] = useState<AnalysisResult>(() => analyzeResume(SAMPLE_RESUME, SAMPLE_JOB));
  const [notice, setNotice] = useState("");
  const [resultView, setResultView] = useState<"evidence" | "plan" | "reliability">("evidence");
  const evaluation = EVALUATION;

  function runAnalysis() {
    if (resume.trim().length < 80 || job.trim().length < 80) {
      setNotice("Add at least a short resume and a complete job description before analysis.");
      return;
    }
    setNotice("");
    setResult(analyzeResume(resume.slice(0, 16000), job.slice(0, 12000)));
    setTimeout(() => document.querySelector("#results")?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
  }

  function loadSample() {
    setResume(SAMPLE_RESUME);
    setJob(SAMPLE_JOB);
    setResult(analyzeResume(SAMPLE_RESUME, SAMPLE_JOB));
    setNotice("Sample restored. Replace either side with your own text when ready.");
  }

  function exportReport() {
    const rows = result.requirements.map((item) => `| ${item.skill} | ${item.priority} | ${statusLabels[item.status]} | ${item.confidence}% | ${item.evidence.replace(/\|/g, "/")} |`).join("\n");
    const report = `# ProofPath AI — Evidence Report\n\nGenerated locally on ${new Date().toLocaleDateString()}\n\n## Role alignment\n\n- Fit score: ${result.requirements.length ? `${result.score}/100` : "not scored"}\n- Must-have coverage: ${result.mustHaveCoverage}%\n- Evidence health: ${result.evidenceHealth}%\n- Model confidence: ${result.confidence}%\n- Evidence model: ${MODEL_INFO.name}\n- Decision threshold: ${MODEL_INFO.decisionThreshold}%\n\n## Requirement map\n\n| Requirement | Priority | Verdict | Confidence | Evidence |\n|---|---|---|---|---|\n${rows}\n\n## Guardrails\n\n${result.guardrails.map((item) => `- ${item}`).join("\n")}\n\n## Next actions\n\n${result.nextActions.map((item, index) => `${index + 1}. ${item}`).join("\n")}\n\n## Interview practice\n\n${result.interviewQuestions.map((item) => `- ${item}`).join("\n")}\n\n---\nBuilt by Vishwanth Vulli · vullivishwanth@gmail.com\n`;
    const url = URL.createObjectURL(new Blob([report], { type: "text/markdown" }));
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "proofpath-evidence-report.md";
    anchor.click();
    URL.revokeObjectURL(url);
    setNotice("Evidence report exported as Markdown.");
  }

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#workspace" aria-label="ProofPath AI home">
          <span className="brand-mark">P/</span>
          <span>ProofPath <em>evidence coach</em></span>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#workspace">Analyze</a>
          <a href="#results">Evidence map</a>
          <a href="#story">Why I built it</a>
          <a href="#method">Method</a>
        </nav>
        <span className="privacy-pill"><i /> Local by design</span>
      </header>

      <section className="intro shell">
        <span className="intro-number" aria-hidden="true">00</span>
        <div className="intro-main">
          <p className="eyebrow">Built for the moment before you click Apply</p>
          <h1>Know what your resume proves—before a recruiter decides.</h1>
          <p className="hero-byline">Designed and built by <strong>Vishwanth Vulli</strong> · Open Track, 2026</p>
        </div>
        <aside className="intro-note">
          <span>One rule</span>
          <p>Every conclusion must point back to something you actually wrote.</p>
          <small>No mystery score. No rewritten history.</small>
        </aside>
      </section>

      <section className="workspace shell" id="workspace" aria-labelledby="workspace-title">
        <div className="section-heading">
          <div>
            <p className="step-label">01 / Put both documents on the desk</p>
            <h2 id="workspace-title">Resume in. Role in. Proof out.</h2>
          </div>
          <div className="workspace-tools">
            <span className="model-pill">Ontology + local evidence model</span>
            <button className="text-button" onClick={loadSample}>Restore demo sample</button>
          </div>
        </div>

        <div className="input-grid">
          <label className="input-card">
            <span className="input-label"><b><i>01</i> Candidate resume</b><small>{resume.length.toLocaleString()} characters</small></span>
            <textarea value={resume} onChange={(event) => setResume(event.target.value)} aria-label="Resume text" />
          </label>
          <label className="input-card">
            <span className="input-label"><b><i>02</i> Target role brief</b><small>{job.length.toLocaleString()} characters</small></span>
            <textarea value={job} onChange={(event) => setJob(event.target.value)} aria-label="Job description text" />
          </label>
        </div>

        <div className="action-row">
          <div className="local-note"><span className="lock-icon">LOCAL</span><span><b>Your documents stay here.</b>The analysis runs in your browser. Only the optional AI draft sends one line, when you click it.</span></div>
          {notice && <p className="notice" role="status">{notice}</p>}
          <button className="primary-button" onClick={runAnalysis}>Show me the proof <span>→</span></button>
        </div>
      </section>

      <section className="results shell" id="results" aria-labelledby="results-title">
        <div className="section-heading">
          <div>
            <p className="step-label">02 / Read the verdicts, not just the score</p>
            <h2 id="results-title">What this resume can defend</h2>
          </div>
          <div className="result-actions"><p className="run-meta">Last run · {result.requirements.length} requirements · {result.processingMs} ms</p><button className="export-button" onClick={exportReport}>Export report ↓</button></div>
        </div>

        <div className="score-grid">
          <article className="fit-card">
            <ScoreRing score={result.requirements.length ? result.score : null} />
            <div>
              <span className="card-kicker">The headline, not the whole story</span>
              <h3>{!result.requirements.length ? "Not enough to score" : result.score >= 75 ? "Strong foundation" : result.score >= 55 ? "Promising, with gaps" : "Needs focused proof"}</h3>
              <p>This is a starting point, not a hiring prediction. Demonstrated outcomes matter more than keyword presence.</p>
            </div>
          </article>
          <article className="metric-card"><span>Must-have coverage</span><strong>{result.mustHaveCoverage}%</strong><div><i style={{ width: `${result.mustHaveCoverage}%` }} /></div></article>
          <article className="metric-card"><span>Evidence health</span><strong>{result.evidenceHealth}%</strong><div><i style={{ width: `${result.evidenceHealth}%` }} /></div></article>
          <article className="metric-card"><span>Model confidence</span><strong>{result.confidence}%</strong><div><i style={{ width: `${result.confidence}%` }} /></div></article>
        </div>

        <div className="view-tabs" role="tablist" aria-label="Analysis views">
          <button role="tab" aria-selected={resultView === "evidence"} onClick={() => setResultView("evidence")}>Evidence map <span>{result.requirements.length}</span></button>
          <button role="tab" aria-selected={resultView === "plan"} onClick={() => setResultView("plan")}>Action plan <span>{result.nextActions.length}</span></button>
          <button role="tab" aria-selected={resultView === "reliability"} onClick={() => setResultView("reliability")}>Reliability test <span>{evaluation.cases}</span></button>
        </div>

        {resultView === "evidence" && (result.requirements.length ? (
          <div className="evidence-table" role="table" aria-label="Requirement evidence mapping">
            <div className="table-row table-head" role="row">
              <span>Requirement</span><span>Priority</span><span>Verdict</span><span>Grounded evidence</span>
            </div>
            {result.requirements.map((item) => (
              <div className="table-row" role="row" key={item.skillId}>
                <span><b>{item.skill}</b><small>{item.category}</small></span>
                <span><i className={`priority priority-${item.priority}`}>{item.priority === "plus" ? "Nice to have" : item.priority}</i></span>
                <span><i className={`status status-${item.status}`}>{statusLabels[item.status]}</i><small>{item.confidence}% confidence</small></span>
                <span className="evidence-copy">“{item.evidence}”<small>{item.reason}</small></span>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state"><span>?</span><h3>No supported requirements detected</h3><p>Paste a fuller engineering job description. The engine refuses to produce a confident score from weak input.</p></div>
        ))}

        {resultView === "plan" && (
          <>
          <div className="plan-grid">
            <article className="plan-card guardrail-card">
              <span className="plan-number">A · Claim guardrails</span><h3>What not to overstate</h3>
              <ul>{result.guardrails.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
            <article className="plan-card action-card">
              <span className="plan-number">B · 7-day proof plan</span><h3>Highest-return actions</h3>
              <ol>{result.nextActions.map((item) => <li key={item}>{item}</li>)}</ol>
            </article>
            <article className="plan-card interview-card">
              <span className="plan-number">C · Interview rehearsal</span><h3>Questions grounded in this role</h3>
              <ul>{result.interviewQuestions.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          </div>
          <DraftCoach weak={result.requirements.filter((item) => item.status === "claimed")} />
          </>
        )}

        {resultView === "reliability" && (
          <div className="reliability-panel">
            <div className="reliability-intro"><div><span className="plan-number">Built-in held-out evaluation</span><h3>Conservative by design.</h3></div><p>{MODEL_INFO.trainingExamples} separate training examples teach a local logistic classifier what proof looks like. These {evaluation.cases} labeled test cases stay held out. The result measures one narrow task—not real-world recruiter accuracy.</p></div>
            <div className="eval-metrics">
              <article><span>Precision</span><strong>{evaluation.precision}%</strong><small>No invented proof</small></article>
              <article><span>Recall</span><strong>{evaluation.recall}%</strong><small>Evidence recovered</small></article>
              <article><span>F1 score</span><strong>{evaluation.f1}%</strong><small>Balanced result</small></article>
              <article><span>Test cases</span><strong>{evaluation.cases}</strong><small>Positive + negative</small></article>
            </div>
            <div className="eval-detail">
              <div className="confusion" aria-label="Confusion matrix"><span /><b>Predicted proof</b><b>Predicted no proof</b><strong>Actual proof</strong><i>{evaluation.truePositive} true positive</i><i>{evaluation.falseNegative} false negative</i><strong>Actual no proof</strong><i>{evaluation.falsePositive} false positive</i><i>{evaluation.trueNegative} true negative</i></div>
              <aside><b>Known conservative miss</b><p>{evaluation.conservativeMiss}</p><small>That miss is intentional: false negatives are safer than fabricating candidate experience.</small></aside>
            </div>
          </div>
        )}
      </section>

      <section className="builder-story shell" id="story" aria-labelledby="story-title">
        <div>
          <p className="step-label">03 / A note from the builder</p>
          <h2 id="story-title">A resume should be ambitious—and still be true.</h2>
        </div>
        <div className="builder-copy">
          <p>
            Students are often pushed toward two bad choices: undersell real work or copy polished claims they cannot
            explain in an interview. ProofPath creates a third path. It separates demonstrated evidence from claims,
            shows the exact supporting sentence, and turns every gap into a practical next step.
          </p>
          <p>
            I chose a small, inspectable model because trust matters more here than sounding magical. The analysis runs
            in the browser, the threshold is documented, and the known miss remains visible.
          </p>
          <div className="signature"><span>Built by</span><strong>Vishwanth Vulli</strong><a href="mailto:vullivishwanth@gmail.com">vullivishwanth@gmail.com</a></div>
        </div>
      </section>

      <section className="method-strip shell" id="method">
        <p className="step-label">04 / Open the black box</p>
        <h2>Nothing important is hidden.</h2>
        <div className="pipeline">
          {result.audit.map((item, index) => (
            <article key={item.stage}><span>0{index + 1}</span><h3>{item.stage}</h3><p>{item.detail}</p></article>
          ))}
        </div>
      </section>

      <footer className="shell">
        <a className="brand footer-brand" href="#workspace"><span className="brand-mark">P</span><span>ProofPath AI</span></a>
        <p>Built by Vishwanth Vulli · <a href="mailto:vullivishwanth@gmail.com">vullivishwanth@gmail.com</a><br />Grounded guidance. No fabricated experience. Analysis stays on your device.</p>
        <a href="#workspace">Run another analysis ↑</a>
      </footer>
    </main>
  );
}
