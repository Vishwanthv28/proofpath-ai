import { runEvaluation } from "../lib/engine.ts";

const result = runEvaluation();

console.log(JSON.stringify(result, null, 2));

if (result.precision < 95 || result.recall < 85 || result.falsePositive > 1) {
  console.error("Evaluation guard failed: the conservative matcher regressed.");
  process.exit(1);
}
