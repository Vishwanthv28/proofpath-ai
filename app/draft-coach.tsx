"use client";

import { useEffect, useState } from "react";
import type { RequirementMatch } from "../lib/engine";

type Outcome = { draft?: string; blocked?: string[]; error?: string; loading?: boolean };

export default function DraftCoach({ weak }: { weak: RequirementMatch[] }) {
  const [enabled, setEnabled] = useState(false);
  const [outcomes, setOutcomes] = useState<Record<string, Outcome>>({});

  useEffect(() => {
    fetch("/api/draft")
      .then((response) => response.json())
      .then((data) => setEnabled(data.enabled === true))
      .catch(() => setEnabled(false));
  }, []);

  async function draftFor(item: RequirementMatch, key: string) {
    setOutcomes((current) => ({ ...current, [key]: { loading: true } }));
    let outcome: Outcome;
    try {
      const response = await fetch("/api/draft", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ skill: item.skill, evidence: item.evidence.slice(0, 600) }),
      });
      outcome = await response.json();
    } catch {
      outcome = { error: "Could not reach the site. Check your connection." };
    }
    setOutcomes((current) => ({ ...current, [key]: outcome }));
  }

  if (!enabled || !weak.length) return null;

  return (
    <section className="draft-coach" aria-labelledby="draft-title">
      <span className="plan-number">D · Optional AI draft</span>
      <h3 id="draft-title">Turn a weak claim into an honest bullet</h3>
      <p>Clicking a button sends only the line shown to an AI service. Drafts that add numbers or listed skills you did not write are blocked. Read every draft before you use it.</p>
      {weak.map((item) => {
        const key = `${item.skillId}:${item.evidence}`;
        const outcome = outcomes[key];
        return (
          <div className="draft-row" key={key}>
            <div>
              <b>{item.skill}</b>
              <small>“{item.evidence}”</small>
              <div role="status">
                {outcome?.draft && <p className="draft-text">{outcome.draft}</p>}
                {outcome?.blocked && <p className="draft-problem">Blocked: the draft {outcome.blocked.join("; ")}.</p>}
                {outcome?.error && <p className="draft-problem">{outcome.error}</p>}
              </div>
            </div>
            <button className="export-button" disabled={outcome?.loading} onClick={() => draftFor(item, key)}>
              {outcome?.loading ? "Drafting…" : "Draft with AI"}
            </button>
          </div>
        );
      })}
    </section>
  );
}
