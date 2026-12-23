import assert from "node:assert/strict";
import test from "node:test";
import { analyzeResume, joinWrappedLines } from "../lib/engine.ts";

test("reads the skills in an AI full-stack job post", () => {
  const job = "Build products with OpenAI, LangChain, vector databases, prompt engineering and AI agents.";
  const ids = analyzeResume("Built a React app.", job).requirements.map((item) => item.skillId);
  assert.deepEqual(ids.sort(), ["agents", "langchain", "llmapi", "prompting", "vectordb"]);
});

test("does not read the word express as the Express framework", () => {
  assert.equal(analyzeResume("Built a React app.", "You express ideas clearly.").requirements.length, 0);
});

test("joins a bullet that a PDF split over two lines", () => {
  const resume = "• Built a dashboard for live trades with\nreal-time updates in React for 200 users.";
  const [react] = analyzeResume(resume, "React is required.").requirements;
  assert.equal(react.status, "proven");
  assert.match(react.evidence, /^• Built a dashboard/);
});

test("keeps separate bullets and headings apart", () => {
  const text = "• Built an API\n• Tested it\nEducation\nJava, SQL";
  assert.equal(joinWrappedLines(text), text);
});

test("an LLM API project is adjacent to LLMs, not proof of them", () => {
  const [llm] = analyzeResume("Built a chat app with OpenAI.", "LLM experience is required.").requirements;
  assert.equal(llm.status, "adjacent");
});
