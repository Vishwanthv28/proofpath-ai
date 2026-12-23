export type Priority = "must" | "core" | "plus";
export type EvidenceStatus = "proven" | "claimed" | "adjacent" | "gap";

export type SkillDefinition = {
  id: string;
  label: string;
  category: "language" | "framework" | "data" | "cloud" | "practice" | "ai";
  aliases: string[];
  adjacent?: string[];
};

export type RequirementMatch = {
  skill: string;
  skillId: string;
  category: SkillDefinition["category"];
  priority: Priority;
  status: EvidenceStatus;
  confidence: number;
  requirement: string;
  evidence: string;
  reason: string;
};

export type AnalysisResult = {
  score: number;
  mustHaveCoverage: number;
  evidenceHealth: number;
  confidence: number;
  processingMs: number;
  requirements: RequirementMatch[];
  strengths: RequirementMatch[];
  gaps: RequirementMatch[];
  guardrails: string[];
  nextActions: string[];
  interviewQuestions: string[];
  audit: { stage: string; detail: string }[];
};

export type EvaluationResult = {
  cases: number;
  trainingExamples: number;
  decisionThreshold: number;
  truePositive: number;
  falsePositive: number;
  trueNegative: number;
  falseNegative: number;
  precision: number;
  recall: number;
  f1: number;
  conservativeMiss: string;
};

const SKILLS: SkillDefinition[] = [
  { id: "java", label: "Java", category: "language", aliases: ["java"] },
  { id: "python", label: "Python", category: "language", aliases: ["python"] },
  { id: "javascript", label: "JavaScript", category: "language", aliases: ["javascript", "js"] },
  { id: "typescript", label: "TypeScript", category: "language", aliases: ["typescript", "ts"] },
  { id: "sql", label: "SQL", category: "data", aliases: ["sql", "structured query language"], adjacent: ["postgresql", "mysql"] },
  { id: "spring", label: "Spring Boot", category: "framework", aliases: ["spring boot", "springboot", "spring framework"] },
  { id: "react", label: "React", category: "framework", aliases: ["react", "react.js", "reactjs"] },
  { id: "nextjs", label: "Next.js", category: "framework", aliases: ["next.js", "nextjs"] },
  { id: "node", label: "Node.js", category: "framework", aliases: ["node.js", "nodejs", "node"] },
  { id: "fastapi", label: "FastAPI", category: "framework", aliases: ["fastapi", "fast api"] },
  { id: "kafka", label: "Kafka", category: "data", aliases: ["apache kafka", "kafka"] },
  { id: "postgresql", label: "PostgreSQL", category: "data", aliases: ["postgresql", "postgres"] },
  { id: "mysql", label: "MySQL", category: "data", aliases: ["mysql"] },
  { id: "mongodb", label: "MongoDB", category: "data", aliases: ["mongodb", "mongo db"] },
  { id: "redis", label: "Redis", category: "data", aliases: ["redis"] },
  { id: "docker", label: "Docker", category: "cloud", aliases: ["docker", "containerization", "containers"] },
  { id: "kubernetes", label: "Kubernetes", category: "cloud", aliases: ["kubernetes", "k8s"] },
  { id: "aws", label: "AWS", category: "cloud", aliases: ["amazon web services", "aws"] },
  { id: "azure", label: "Azure", category: "cloud", aliases: ["microsoft azure", "azure"] },
  { id: "gcp", label: "GCP", category: "cloud", aliases: ["google cloud platform", "gcp"] },
  { id: "git", label: "Git", category: "practice", aliases: ["git", "github"] },
  { id: "rest", label: "REST APIs", category: "practice", aliases: ["rest api", "restful api", "rest apis", "restful apis", "restful services"] },
  { id: "microservices", label: "Microservices", category: "practice", aliases: ["microservices", "microservice architecture"] },
  { id: "testing", label: "Automated Testing", category: "practice", aliases: ["unit testing", "integration testing", "automated testing", "junit"] },
  { id: "cicd", label: "CI/CD", category: "practice", aliases: ["ci/cd", "continuous integration", "github actions"] },
  { id: "ml", label: "Machine Learning", category: "ai", aliases: ["machine learning", "ml models", "predictive model"] },
  { id: "llm", label: "LLMs", category: "ai", aliases: ["large language models", "llm", "llms", "large language model", "generative ai", "genai", "gen ai"], adjacent: ["llmapi", "rag", "langchain"] },
  { id: "pytorch", label: "PyTorch", category: "ai", aliases: ["pytorch", "torch"] },
  { id: "tensorflow", label: "TensorFlow", category: "ai", aliases: ["tensorflow", "keras"] },
  { id: "rag", label: "RAG", category: "ai", aliases: ["retrieval augmented generation", "retrieval-augmented generation", "rag"] },
  { id: "llmapi", label: "LLM APIs", category: "ai", aliases: ["openai", "openai api", "anthropic", "claude api", "gemini api", "llm api", "llm apis"] },
  { id: "langchain", label: "LangChain / LangGraph", category: "ai", aliases: ["langchain", "langgraph"] },
  { id: "vectordb", label: "Vector Databases", category: "ai", aliases: ["vector database", "vector databases", "vector db", "pinecone", "chromadb", "pgvector", "weaviate", "qdrant", "faiss"] },
  { id: "prompting", label: "Prompt Engineering", category: "ai", aliases: ["prompt engineering", "prompt design"] },
  { id: "agents", label: "AI Agents", category: "ai", aliases: ["ai agent", "ai agents", "llm agents", "agentic", "agentic ai"] },
  { id: "express", label: "Express", category: "framework", aliases: ["express.js", "expressjs"] },
  { id: "htmlcss", label: "HTML / CSS", category: "framework", aliases: ["html", "html5", "css", "css3"] },
  { id: "tailwind", label: "Tailwind CSS", category: "framework", aliases: ["tailwind", "tailwindcss"] },
  { id: "graphql", label: "GraphQL", category: "practice", aliases: ["graphql"] },
  { id: "websockets", label: "WebSockets", category: "practice", aliases: ["websocket", "websockets"] },
  { id: "supabase", label: "Supabase", category: "data", aliases: ["supabase"] },
  { id: "firebase", label: "Firebase", category: "data", aliases: ["firebase", "firestore"] },
];

const ACTION_VERBS = /\b(built|developed|designed|implemented|deployed|created|optimized|improved|scaled|integrated|tested|owned|led|reduced|increased|automated|trained|containerized|collaborated)\b/i;
const METRIC = /\b\d+(?:\.\d+)?\s*(?:%|x|ms|s|seconds?|minutes?|hours?|k|m|million|requests?|users?|records?|ops\/sec)\b/i;
const MUST_CUES = /\b(must|required|requirements?|strong|proficient|hands-on|minimum|essential)\b/i;
const PLUS_CUES = /\b(preferred|nice to have|bonus|plus|desirable|optional)\b/i;
const WEAK_CUES = /\b(familiar|familiarity|basic|beginner|learning|coursework|exposure|knowledge|understanding|interested|worked with|used in class|read about)\b/i;
const SCOPE_CUES = /\b(api|apis|service|services|pipeline|dashboard|system|workflow|model|application|platform|queries|consumer|consumers|interface|tests|project|migration|pull requests|events)\b/i;

type TrainingExample = { text: string; label: 0 | 1 };

const TRAINING_EXAMPLES: TrainingExample[] = [
  { text: "Built a Java API for a student scheduling platform.", label: 1 },
  { text: "Designed a Python data pipeline for nightly reports.", label: 1 },
  { text: "Implemented integration tests across the payment service.", label: 1 },
  { text: "Deployed a Spring Boot service to production.", label: 1 },
  { text: "Optimized SQL queries and reduced response time by 42%.", label: 1 },
  { text: "Automated a CI/CD workflow for three applications.", label: 1 },
  { text: "Developed a forecasting model for inventory planning.", label: 1 },
  { text: "Created a React dashboard used by 200 students.", label: 1 },
  { text: "Led a PostgreSQL migration with zero downtime.", label: 1 },
  { text: "Containerized five microservices with Docker.", label: 1 },
  { text: "Integrated Kafka consumers into an order workflow.", label: 1 },
  { text: "Collaborated through GitHub pull requests on a team project.", label: 1 },
  { text: "Java, Spring Boot, SQL, Docker, Git", label: 0 },
  { text: "Familiar with Python and machine learning.", label: 0 },
  { text: "Basic knowledge of Kubernetes.", label: 0 },
  { text: "Currently learning React.", label: 0 },
  { text: "Understanding of cloud platforms.", label: 0 },
  { text: "Exposure to Kafka in coursework.", label: 0 },
  { text: "Worked with PostgreSQL on a student project.", label: 0 },
  { text: "Used Docker in class.", label: 0 },
  { text: "Knowledge of REST APIs.", label: 0 },
  { text: "Completed coursework covering automated testing.", label: 0 },
  { text: "Read about microservice architecture.", label: 0 },
  { text: "Interested in generative AI and LLMs.", label: 0 },
];

function featuresFor(text: string) {
  const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
  const commaCount = (text.match(/,/g) ?? []).length;
  return [
    1,
    ACTION_VERBS.test(text) ? 1 : 0,
    METRIC.test(text) ? 1 : 0,
    SCOPE_CUES.test(text) ? 1 : 0,
    WEAK_CUES.test(text) ? 1 : 0,
    commaCount >= 2 && !ACTION_VERBS.test(text) ? 1 : 0,
    Math.min(wordCount / 24, 1),
  ];
}

function sigmoid(value: number) {
  return 1 / (1 + Math.exp(-Math.max(-20, Math.min(20, value))));
}

function trainEvidenceModel() {
  const weights = new Array(featuresFor("").length).fill(0) as number[];
  const learningRate = 0.42;
  const regularization = 0.008;

  for (let epoch = 0; epoch < 900; epoch += 1) {
    const gradients = new Array(weights.length).fill(0) as number[];
    for (const example of TRAINING_EXAMPLES) {
      const features = featuresFor(example.text);
      const prediction = sigmoid(features.reduce((sum, feature, index) => sum + feature * weights[index], 0));
      const error = prediction - example.label;
      features.forEach((feature, index) => { gradients[index] += error * feature; });
    }
    weights.forEach((weight, index) => {
      const penalty = index === 0 ? 0 : regularization * weight;
      weights[index] -= learningRate * ((gradients[index] / TRAINING_EXAMPLES.length) + penalty);
    });
  }
  return weights;
}

const EVIDENCE_MODEL_WEIGHTS = trainEvidenceModel();
const EVIDENCE_THRESHOLD = 0.68;

function evidenceProbability(text: string) {
  const features = featuresFor(text);
  return sigmoid(features.reduce((sum, feature, index) => sum + feature * EVIDENCE_MODEL_WEIGHTS[index], 0));
}

export const MODEL_INFO = {
  name: "EvidenceSignal LR v1",
  trainingExamples: TRAINING_EXAMPLES.length,
  decisionThreshold: Math.round(EVIDENCE_THRESHOLD * 100),
  features: ["action", "metric", "scope", "weak-language", "list-shape", "context-length"],
};

function normalized(text: string) {
  return ` ${text.toLowerCase().replace(/[^a-z0-9+#./%-]+/g, " ").replace(/\s+/g, " ").trim()} `;
}

function containsAlias(text: string, alias: string) {
  const clean = alias.toLowerCase();
  return text.includes(` ${clean} `) || text.includes(` ${clean},`) || text.includes(` ${clean}.`) || text.includes(` ${clean}/`);
}

// Text copied from a PDF breaks one bullet over several lines. A line that starts
// in lowercase continues the previous line unless that line already ended.
export function joinWrappedLines(text: string) {
  const lines: string[] = [];
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    const previous = lines[lines.length - 1];
    if (previous && /^[a-z]/.test(line) && !/[.!?:]$/.test(previous)) {
      lines[lines.length - 1] = `${previous} ${line}`;
    } else {
      lines.push(line);
    }
  }
  return lines.join("\n");
}

export function skillsIn(text: string) {
  const clean = normalized(text);
  return SKILLS.filter((skill) => skill.aliases.some((alias) => containsAlias(clean, alias)));
}

export function hasActionVerb(text: string) {
  return ACTION_VERBS.test(text);
}

function sentences(text: string) {
  return joinWrappedLines(text)
    .split(/(?<=[.!?])\s+|\n+/)
    .map((value) => value.trim())
    .filter(Boolean);
}

function sentenceFor(text: string, aliases: string[]) {
  const found = sentences(text).find((line) => aliases.some((alias) => containsAlias(normalized(line), alias)));
  return found ?? "";
}

function strongestSentenceFor(text: string, aliases: string[]) {
  const candidates = sentences(text).filter((line) => aliases.some((alias) => containsAlias(normalized(line), alias)));
  return candidates.sort((a, b) => {
    const score = (line: string) => (ACTION_VERBS.test(line) ? 4 : 0) + (METRIC.test(line) ? 2 : 0) + Math.min(line.length / 200, 1);
    return score(b) - score(a);
  })[0] ?? "";
}

function priorityFor(context: string): Priority {
  if (PLUS_CUES.test(context)) return "plus";
  if (MUST_CUES.test(context)) return "must";
  return "core";
}

function statusFor(resume: string, skill: SkillDefinition) {
  const resumeNormalized = normalized(resume);
  const aliases = skill.aliases.filter((alias) => containsAlias(resumeNormalized, alias));
  if (aliases.length) {
    const context = strongestSentenceFor(resume, aliases);
    const action = ACTION_VERBS.test(context);
    const metric = METRIC.test(context);
    const repeatCount = skill.aliases.reduce((count, alias) => count + resumeNormalized.split(` ${alias.toLowerCase()} `).length - 1, 0);
    const probability = evidenceProbability(context);
    const isProven = probability >= EVIDENCE_THRESHOLD;
    const verdictConfidence = isProven ? probability : 1 - probability;
    const confidence = Math.min(97, Math.max(55, Math.round(verdictConfidence * 100) + (repeatCount > 1 ? 3 : 0)));
    if (isProven) {
      return {
        status: "proven" as const,
        confidence,
        evidence: context || `${skill.label} appears in the resume.`,
        reason: metric
          ? "The local evidence model found a concrete action and measurable outcome."
          : "The local evidence model found a concrete action tied to delivery.",
      };
    }
    return {
      status: "claimed" as const,
      confidence,
      evidence: context || `${skill.label} is listed without supporting context.`,
      reason: action
        ? "Some delivery language exists, but the evidence model stayed below its conservative threshold."
        : "Mentioned, but no concrete action or outcome proves depth.",
    };
  }

  const adjacent = (skill.adjacent ?? []).find((id) => {
    const related = SKILLS.find((entry) => entry.id === id);
    return related?.aliases.some((alias) => containsAlias(resumeNormalized, alias));
  });
  if (adjacent) {
    const related = SKILLS.find((entry) => entry.id === adjacent)!;
    return {
      status: "adjacent" as const,
      confidence: 46,
      evidence: sentenceFor(resume, related.aliases) || `${related.label} suggests transferable knowledge.`,
      reason: `Related ${related.label} evidence exists, but ${skill.label} is not explicit.`,
    };
  }

  return {
    status: "gap" as const,
    confidence: 91,
    evidence: "No grounded resume evidence found.",
    reason: "Kept as a gap instead of inventing experience.",
  };
}

function weight(priority: Priority) {
  return priority === "must" ? 1.5 : priority === "core" ? 1 : 0.6;
}

function credit(status: EvidenceStatus) {
  return status === "proven" ? 1 : status === "claimed" ? 0.58 : status === "adjacent" ? 0.36 : 0;
}

export function analyzeResume(resume: string, job: string): AnalysisResult {
  const start = typeof performance !== "undefined" ? performance.now() : Date.now();
  const extracted = skillsIn(job);
  const requirements = extracted.map((skill) => {
    const requirement = sentenceFor(job, skill.aliases) || `${skill.label} is requested.`;
    const evidence = statusFor(resume, skill);
    return {
      skill: skill.label,
      skillId: skill.id,
      category: skill.category,
      priority: priorityFor(requirement),
      requirement,
      ...evidence,
    };
  });

  const totalWeight = requirements.reduce((sum, item) => sum + weight(item.priority), 0) || 1;
  const earned = requirements.reduce((sum, item) => sum + weight(item.priority) * credit(item.status), 0);
  const must = requirements.filter((item) => item.priority === "must");
  const strong = requirements.filter((item) => item.status === "proven");
  const weak = requirements.filter((item) => item.status === "claimed" || item.status === "adjacent");
  const gaps = requirements.filter((item) => item.status === "gap");
  const score = Math.round((earned / totalWeight) * 100);
  const mustHaveCoverage = must.length
    ? Math.round((must.filter((item) => item.status === "proven" || item.status === "claimed").length / must.length) * 100)
    : Math.round((requirements.filter((item) => item.status !== "gap").length / Math.max(requirements.length, 1)) * 100);
  const evidenceHealth = Math.round((strong.length / Math.max(requirements.length, 1)) * 100);
  const confidence = Math.round(requirements.reduce((sum, item) => sum + item.confidence, 0) / Math.max(requirements.length, 1));
  const processingMs = Math.max(4, Math.round((typeof performance !== "undefined" ? performance.now() : Date.now()) - start));

  const guardrails = [
    ...weak.slice(0, 3).map((item) => `${item.skill}: found a claim, but not enough evidence to call it proven.`),
    ...gaps.slice(0, 2).map((item) => `${item.skill}: no evidence found; ProofPath will not fabricate it.`),
  ];
  if (!requirements.length) guardrails.push("No supported requirements were detected. Add a fuller job description.");

  const nextActions = [
    ...gaps.filter((item) => item.priority !== "plus").slice(0, 2).map((item) => `Build one small ${item.skill} proof project and document the result.`),
    ...weak.slice(0, 2).map((item) => `Rewrite the ${item.skill} bullet with an action, scope, and measurable outcome.`),
  ].slice(0, 3);
  if (!nextActions.length) nextActions.push("Tailor the strongest two project bullets to the role's must-have language.");

  const interviewQuestions = [
    ...strong.slice(0, 2).map((item) => `Walk me through a tradeoff you made while using ${item.skill}.`),
    ...gaps.slice(0, 2).map((item) => `How would you approach a first production task involving ${item.skill}?`),
  ].slice(0, 3);

  return {
    score,
    mustHaveCoverage,
    evidenceHealth,
    confidence,
    processingMs,
    requirements,
    strengths: strong,
    gaps,
    guardrails,
    nextActions,
    interviewQuestions,
    audit: [
      { stage: "Input guard", detail: `${resume.length + job.length} characters processed locally` },
      { stage: "Requirement parser", detail: `${requirements.length} supported requirements extracted` },
      { stage: "Hybrid evidence model", detail: `${strong.length} proven · ${weak.length} weak · ${gaps.length} gaps` },
      { stage: "Decision planner", detail: `${nextActions.length} bounded next actions generated` },
    ],
  };
}

export const SAMPLE_RESUME = `Vishwanth Vulli — Software Engineering Student

SKILLS
Java, Spring Boot, Kafka, Docker, React, Git, REST APIs

PROJECTS
Built a Spring Boot microservices platform with REST APIs, Eureka service discovery, and Resilience4j fallbacks; tested recovery across three dependent services.
Developed OrderFlow, an event-driven Java trading engine using Kafka and WebSockets, and measured 14.6 million order-book operations per second in a controlled benchmark.
Created a responsive React interface and containerized the application workflow with Docker.

EXPERIENCE
Collaborated through GitHub pull requests and documented architecture decisions, edge cases, and performance tradeoffs.`;

export const SAMPLE_JOB = `Backend Engineering Intern

We are looking for a student who can build reliable, observable product systems.
Required: strong Java fundamentals and hands-on experience building REST APIs with Spring Boot.
Experience with SQL and PostgreSQL is essential.
You will work with event-driven services using Kafka and microservice architecture.
Docker and Git are expected for local development and delivery.
Automated testing and CI/CD experience are preferred.
Kubernetes is a bonus.`;

type EvaluationCase = { resume: string; job: string; shouldProve: boolean; label: string };

const EVALUATION_CASES: EvaluationCase[] = [
  { resume: "Built a Java service handling 20k requests.", job: "Strong Java is required.", shouldProve: true, label: "Java action + metric" },
  { resume: "Developed Python pipelines for 2 million records.", job: "Python is required.", shouldProve: true, label: "Python pipeline" },
  { resume: "Created a JavaScript dashboard used by 300 users.", job: "JavaScript experience is essential.", shouldProve: true, label: "JavaScript UI" },
  { resume: "Implemented TypeScript types that reduced defects by 20%.", job: "TypeScript is required.", shouldProve: true, label: "TypeScript outcome" },
  { resume: "Optimized SQL queries and reduced latency by 35%.", job: "Strong SQL is required.", shouldProve: true, label: "SQL optimization" },
  { resume: "Built Spring Boot APIs for three microservices.", job: "Spring Boot is required.", shouldProve: true, label: "Spring Boot delivery" },
  { resume: "Developed a React interface for 500 students.", job: "React experience is essential.", shouldProve: true, label: "React product" },
  { resume: "Deployed a Next.js portal used by 80 staff.", job: "Next.js experience is required.", shouldProve: true, label: "Next.js deployment" },
  { resume: "Implemented Kafka consumers processing 10k events per second.", job: "Kafka is required.", shouldProve: true, label: "Kafka throughput" },
  { resume: "Containerized five services with Docker.", job: "Docker experience is required.", shouldProve: true, label: "Docker delivery" },
  { resume: "Deployed an AWS Lambda workflow for 1 million events.", job: "AWS is required.", shouldProve: true, label: "AWS delivery" },
  { resume: "Built REST APIs serving 200 requests per second.", job: "REST APIs are essential.", shouldProve: true, label: "REST API evidence" },
  { resume: "Designed microservices with isolated failure handling.", job: "Microservices experience is required.", shouldProve: true, label: "Microservice design" },
  { resume: "Implemented JUnit integration testing across 40 cases.", job: "Automated testing is required.", shouldProve: true, label: "Testing evidence" },
  { resume: "Automated CI/CD with GitHub Actions and cut delivery time by 50%.", job: "CI/CD experience is required.", shouldProve: true, label: "CI/CD outcome" },
  { resume: "Worked with PostgreSQL on a student project.", job: "PostgreSQL is required.", shouldProve: true, label: "Conservative wording" },
  { resume: "Built a Python forecasting model.", job: "Java is required.", shouldProve: false, label: "Different language" },
  { resume: "Developed a Java backend.", job: "React is required.", shouldProve: false, label: "Different layer" },
  { resume: "Designed MySQL tables.", job: "PostgreSQL is required.", shouldProve: false, label: "Adjacent database" },
  { resume: "Deployed Docker containers.", job: "Kubernetes is required.", shouldProve: false, label: "Adjacent cloud tool" },
  { resume: "Built a React dashboard.", job: "Next.js is required.", shouldProve: false, label: "Adjacent framework" },
  { resume: "Created batch jobs in Python.", job: "Kafka is required.", shouldProve: false, label: "Missing event stack" },
  { resume: "Designed REST APIs.", job: "Graph data experience is required.", shouldProve: false, label: "Unsupported requirement" },
  { resume: "Built ML models with PyTorch.", job: "TensorFlow is required.", shouldProve: false, label: "Different ML framework" },
  { resume: "Used Git for version control.", job: "CI/CD is required.", shouldProve: false, label: "Practice is not pipeline" },
  { resume: "Created Node.js services.", job: "Spring Boot is required.", shouldProve: false, label: "Different backend stack" },
  { resume: "Analyzed data with SQL.", job: "Machine learning is required.", shouldProve: false, label: "Data work is not ML" },
  { resume: "Developed a FastAPI endpoint.", job: "LLM experience is required.", shouldProve: false, label: "API work is not LLM" },
  { resume: "Built a JavaScript page.", job: "Java is required.", shouldProve: false, label: "Boundary collision check" },
  { resume: "Deployed on Azure.", job: "AWS is required.", shouldProve: false, label: "Different cloud" },
  { resume: "Built a MongoDB application.", job: "Redis is required.", shouldProve: false, label: "Different data store" },
  { resume: "Created a responsive web page.", job: "Docker is required.", shouldProve: false, label: "No container evidence" },
];

export function runEvaluation(): EvaluationResult {
  let truePositive = 0;
  let falsePositive = 0;
  let trueNegative = 0;
  let falseNegative = 0;

  for (const test of EVALUATION_CASES) {
    const result = analyzeResume(test.resume, test.job);
    const predicted = result.requirements.some((item) => item.status === "proven");
    if (predicted && test.shouldProve) truePositive += 1;
    if (predicted && !test.shouldProve) falsePositive += 1;
    if (!predicted && !test.shouldProve) trueNegative += 1;
    if (!predicted && test.shouldProve) falseNegative += 1;
  }

  const precision = truePositive / Math.max(truePositive + falsePositive, 1);
  const recall = truePositive / Math.max(truePositive + falseNegative, 1);
  const f1 = (2 * precision * recall) / Math.max(precision + recall, Number.EPSILON);
  return {
    cases: EVALUATION_CASES.length,
    trainingExamples: TRAINING_EXAMPLES.length,
    decisionThreshold: Math.round(EVIDENCE_THRESHOLD * 100),
    truePositive,
    falsePositive,
    trueNegative,
    falseNegative,
    precision: Math.round(precision * 100),
    recall: Math.round(recall * 100),
    f1: Math.round(f1 * 100),
    conservativeMiss: "‘Worked with PostgreSQL’ stays a claim because it lacks a concrete action or outcome.",
  };
}
