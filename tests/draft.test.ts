import assert from "node:assert/strict";
import test, { afterEach, beforeEach } from "node:test";
import { GET, POST } from "../app/api/draft/route.ts";
import { checkDraft } from "../lib/grounding.ts";

const realFetch = globalThis.fetch;
let sent: { url: string; body: string } | null = null;

function modelSays(text: string) {
  globalThis.fetch = (async (url: string, init: RequestInit) => {
    sent = { url, body: String(init.body) };
    return Response.json({ choices: [{ message: { content: text } }] });
  }) as typeof fetch;
}

function post(body: unknown, client: string) {
  return POST(new Request("http://localhost/api/draft", {
    method: "POST",
    headers: { "x-forwarded-for": client },
    body: JSON.stringify(body),
  }));
}

beforeEach(() => {
  sent = null;
  process.env.LLM_BASE_URL = "https://llm.test/v1/";
  process.env.LLM_API_KEY = "test-key";
  process.env.LLM_MODEL = "test-model";
});
afterEach(() => { globalThis.fetch = realFetch; });

test("blocks invented numbers, skills and work", () => {
  assert.equal(checkDraft("Built a React app for 500 users.", "Built a React app.", "React").ok, false);
  assert.equal(checkDraft("Built a React app on AWS.", "Built a React app.", "React").ok, false);
  assert.equal(checkDraft("Built a reporting tool with SQL.", "Java, SQL, Git", "SQL").ok, false);
});

test("allows grounded drafts and blanks", () => {
  assert.equal(checkDraft("Built [what you built] with SQL, improving [result].", "Java, SQL, Git", "SQL").ok, true);
  assert.equal(checkDraft("Developed a React app used by 200 students.", "React app for 200 students", "React").ok, false);
  assert.equal(checkDraft("Developed a React app for 200 students.", "Created a React app for 200 students", "React").ok, true);
});

test("returns a grounded draft from the configured provider", async () => {
  modelSays("Built [what you built] with SQL.");
  const response = await post({ skill: "SQL", evidence: "Java, SQL, Git" }, "a");
  assert.deepEqual(await response.json(), { draft: "Built [what you built] with SQL." });
  assert.equal(sent?.url, "https://llm.test/v1/chat/completions");
});

test("blocks a draft that the model made up", async () => {
  modelSays("Cut SQL query time by 40%.");
  const data = await (await post({ skill: "SQL", evidence: "Optimized SQL queries" }, "b")).json();
  assert.equal(data.draft, undefined);
  assert.match(data.blocked[0], /40/);
});

test("rejects bad input without calling the provider", async () => {
  modelSays("unused");
  assert.equal((await post({ skill: "SQL" }, "c")).status, 400);
  assert.equal((await post({ skill: "SQL", evidence: "x".repeat(601) }, "c")).status, 400);
  assert.equal(sent, null);
});

test("limits repeated requests", async () => {
  modelSays("Built [what you built] with SQL.");
  const codes: number[] = [];
  for (let i = 0; i < 9; i += 1) codes.push((await post({ skill: "SQL", evidence: "SQL" }, "d")).status);
  assert.deepEqual(codes, [...Array(8).fill(200), 429]);
});

test("stays off when no key is set", async () => {
  delete process.env.LLM_API_KEY;
  assert.deepEqual(await (await GET()).json(), { enabled: false });
  assert.equal((await post({ skill: "SQL", evidence: "SQL" }, "e")).status, 503);
});
