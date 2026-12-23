import { hasActionVerb, skillsIn } from "./engine.ts";

export type GroundingResult = { ok: true } | { ok: false; problems: string[] };

const NUMBER = /\d+(?:[.,]\d+)*/g;

// Checks a model-written bullet against the only sentence it was given.
// Text inside [brackets] is a blank for the student to fill, so it is ignored.
export function checkDraft(draft: string, evidence: string, skill: string): GroundingResult {
  const problems: string[] = [];
  const claims = draft.replace(/\[[^\]]*\]/g, " ");

  const known = new Set(evidence.match(NUMBER) ?? []);
  const newNumbers = (claims.match(NUMBER) ?? []).filter((value) => !known.has(value));
  if (newNumbers.length) problems.push(`adds numbers you did not write: ${newNumbers.join(", ")}`);

  const allowed = new Set(skillsIn(`${evidence} ${skill}`).map((item) => item.id));
  const newSkills = skillsIn(claims).filter((item) => !allowed.has(item.id));
  if (newSkills.length) problems.push(`adds skills you did not write: ${newSkills.map((item) => item.label).join(", ")}`);

  // A bare skills list says nothing about what was built, so the draft must ask.
  if (!hasActionVerb(evidence) && !/\[[^\]]+\]/.test(draft)) {
    problems.push("describes work that your resume does not mention");
  }

  return problems.length ? { ok: false, problems } : { ok: true };
}
