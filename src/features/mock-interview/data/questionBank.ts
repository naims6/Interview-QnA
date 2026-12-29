import type {
  ExperienceLevel,
  InterviewConfig,
  InterviewDuration,
  InterviewQuestion,
  InterviewTrack,
  InterviewerPersona,
} from "../types";

export const DURATION_OPTIONS: {
  value: InterviewDuration;
  label: string;
  questionCount: number;
  subtitle: string;
}[] = [
  {
    value: 10,
    label: "10 min",
    questionCount: 3,
    subtitle: "Quick warm-up • ~3 questions",
  },
  {
    value: 15,
    label: "15 min",
    questionCount: 4,
    subtitle: "Focused screen • ~4 questions",
  },
  {
    value: 20,
    label: "20 min",
    questionCount: 5,
    subtitle: "Standard round • ~5 questions",
  },
  {
    value: 30,
    label: "30 min",
    questionCount: 7,
    subtitle: "Deep dive • ~7 questions",
  },
];

export const TRACK_OPTIONS: {
  value: InterviewTrack;
  label: string;
  description: string;
}[] = [
  {
    value: "frontend",
    label: "Frontend Engineering",
    description: "React, rendering, state, browser performance & accessibility",
  },
  {
    value: "backend",
    label: "Backend Engineering",
    description: "APIs, databases, concurrency, caching & reliability",
  },
  {
    value: "fullstack",
    label: "Full-Stack Engineering",
    description: "End-to-end architecture, auth, data flow & deployment",
  },
  {
    value: "system-design",
    label: "System Design",
    description: "Scalability, distributed systems, bottlenecks & trade-offs",
  },
  {
    value: "dsa",
    label: "Data Structures & Algorithms",
    description: "Complexity analysis, problem decomposition & edge cases",
  },
  {
    value: "behavioral",
    label: "Behavioral & Leadership",
    description: "STAR storytelling, conflict resolution & ownership",
  },
];

export const LEVEL_OPTIONS: {
  value: ExperienceLevel;
  label: string;
  hint: string;
}[] = [
  { value: "junior", label: "Junior", hint: "0–2 yrs • Core fundamentals" },
  { value: "mid", label: "Mid-Level", hint: "2–5 yrs • Production trade-offs" },
  { value: "senior", label: "Senior", hint: "5+ yrs • Architecture & scale" },
];

export const PERSONA_OPTIONS: {
  value: InterviewerPersona;
  name: string;
  role: string;
  style: string;
}[] = [
  {
    value: "mentor",
    name: "Maya Lin",
    role: "AI Staff Mentor",
    style: "Supportive & collaborative",
  },
  {
    value: "standard",
    name: "Alex Rivera",
    role: "AI Engineering Lead",
    style: "Balanced & realistic",
  },
  {
    value: "bar-raiser",
    name: "Jordan Vance",
    role: "AI Principal Bar Raiser",
    style: "Rigorous & deep-probing",
  },
];

export const QUESTION_BANK: InterviewQuestion[] = [
  // FRONTEND
  {
    id: "fe-1",
    track: "frontend",
    topic: "React & Hooks",
    level: "mid",
    prompt:
      "Walk me through how React's reconciliation and rendering cycle work, and how you diagnose unnecessary re-renders in a complex dashboard.",
    followUp:
      "When would React.memo or useMemo actually hurt performance instead of helping?",
    expectedConcepts: [
      "virtual dom",
      "reconciliation",
      "state",
      "props",
      "profiler",
      "memo",
      "referential equality",
      "key",
    ],
    idealHighlights: [
      "Explains state/props changes triggering render vs commit phase",
      "Mentions React DevTools Profiler to measure before optimizing",
      "Discusses referential equality and memoization overhead",
    ],
  },
  {
    id: "fe-2",
    track: "frontend",
    topic: "Web Performance",
    level: "mid",
    prompt:
      "A product page has a poor Largest Contentful Paint (LCP) and noticeable layout shift (CLS). How would you systematically investigate and fix both?",
    followUp:
      "How do you prevent third-party scripts or fonts from blocking initial render?",
    expectedConcepts: [
      "lcp",
      "cls",
      "image",
      "preload",
      "dimensions",
      "font",
      "bundle",
      "lighthouse",
    ],
    idealHighlights: [
      "Identifies hero image priority, preload, and modern formats for LCP",
      "Reserves explicit width/height or aspect-ratio to eliminate CLS",
      "Uses Lighthouse / Web Vitals / Performance tab for measurement",
    ],
  },
  {
    id: "fe-3",
    track: "frontend",
    topic: "Next.js & SSR",
    level: "senior",
    prompt:
      "Compare Server-Side Rendering, Static Generation, and Client-Side Rendering in Next.js. How do you decide which strategy to use for a multi-tenant app?",
    followUp:
      "How do hydration mismatches happen, and how do you avoid them?",
    expectedConcepts: [
      "ssr",
      "ssg",
      "csr",
      "hydration",
      "caching",
      "seo",
      "ttfb",
      "streaming",
    ],
    idealHighlights: [
      "Balances TTFB, SEO, personalization, and cache invalidation",
      "Explains streaming / Suspense boundaries",
      "Addresses deterministic server/client output for hydration",
    ],
  },
  {
    id: "fe-4",
    track: "frontend",
    topic: "State Management",
    level: "junior",
    prompt:
      "How do you decide whether state belongs in local component state, React Context, URL search params, or a global store?",
    followUp:
      "What are the main pitfalls of putting frequently updating state in React Context?",
    expectedConcepts: [
      "local",
      "context",
      "url",
      "server state",
      "re-render",
      "scope",
      "cache",
    ],
    idealHighlights: [
      "Separates UI state, shareable URL state, and async server cache",
      "Notes Context re-renders all consumers on value change",
    ],
  },
  {
    id: "fe-5",
    track: "frontend",
    topic: "Accessibility",
    level: "mid",
    prompt:
      "If you are building a custom modal dialog or combobox from scratch, what accessibility requirements must you implement?",
    followUp: "How does focus trapping work when the modal closes?",
    expectedConcepts: [
      "aria",
      "keyboard",
      "focus",
      "escape",
      "screen reader",
      "semantic",
      "tab",
    ],
    idealHighlights: [
      "Covers focus trapping, Escape key, and restoring focus on close",
      "Mentions semantic HTML and ARIA roles/attributes",
    ],
  },

  // BACKEND
  {
    id: "be-1",
    track: "backend",
    topic: "SQL & Indexing",
    level: "mid",
    prompt:
      "An API endpoint backed by a PostgreSQL table of 50 million rows suddenly slowed from 20ms to 4 seconds. How do you debug and optimize it?",
    followUp:
      "When can adding an index actually degrade overall database performance?",
    expectedConcepts: [
      "explain",
      "index",
      "sequential scan",
      "composite",
      "write",
      "cardinality",
      "n+1",
      "query",
    ],
    idealHighlights: [
      "Uses EXPLAIN ANALYZE to spot sequential scans or bad plans",
      "Evaluates composite index column order and cardinality",
      "Explains write amplification and storage cost of over-indexing",
    ],
  },
  {
    id: "be-2",
    track: "backend",
    topic: "Caching & Redis",
    level: "mid",
    prompt:
      "Explain cache-aside vs write-through caching. How do you handle cache invalidation and prevent a cache stampede under high traffic?",
    followUp:
      "What happens if Redis goes down momentarily—how should your service degrade?",
    expectedConcepts: [
      "ttl",
      "invalidation",
      "stampede",
      "lock",
      "write-through",
      "cache-aside",
      "fallback",
      "eviction",
    ],
    idealHighlights: [
      "Contrasts cache-aside and write-through consistency trade-offs",
      "Uses jittered TTLs, mutex/singleflight locks to stop stampedes",
      "Plans graceful degradation to DB with rate limiting",
    ],
  },
  {
    id: "be-3",
    track: "backend",
    topic: "REST & GraphQL",
    level: "junior",
    prompt:
      "How do you design idempotent REST APIs for payment or order creation, and why does idempotency matter?",
    followUp:
      "Which HTTP status codes would you return for duplicate vs invalid requests?",
    expectedConcepts: [
      "idempotency",
      "retry",
      "key",
      "post",
      "duplicate",
      "transaction",
      "status",
    ],
    idealHighlights: [
      "Uses client-generated Idempotency-Key stored with request hash/result",
      "Prevents double-charging on network retries/timeouts",
    ],
  },
  {
    id: "be-4",
    track: "backend",
    topic: "Auth & Security",
    level: "mid",
    prompt:
      "Compare JWT-based stateless authentication with server-side sessions. How do you handle token revocation and refresh tokens securely?",
    followUp:
      "Where should tokens be stored in the browser to mitigate XSS and CSRF?",
    expectedConcepts: [
      "jwt",
      "session",
      "httponly",
      "xss",
      "csrf",
      "refresh",
      "revocation",
      "expiration",
    ],
    idealHighlights: [
      "Uses short-lived access tokens + rotating refresh tokens",
      "Stores tokens in HttpOnly, Secure, SameSite cookies",
      "Addresses revocation via blocklist or session store",
    ],
  },
  {
    id: "be-5",
    track: "backend",
    topic: "Message Queues",
    level: "senior",
    prompt:
      "When should you introduce an asynchronous message queue instead of synchronous HTTP calls, and how do you handle poison messages and retries?",
    followUp:
      "How do you guarantee at-least-once delivery without causing duplicate side effects?",
    expectedConcepts: [
      "async",
      "decouple",
      "dlq",
      "dead letter",
      "backoff",
      "idempotent",
      "backpressure",
    ],
    idealHighlights: [
      "Uses exponential backoff + jitter and Dead Letter Queues (DLQ)",
      "Pairs at-least-once delivery with idempotent consumers",
    ],
  },

  // FULLSTACK
  {
    id: "fs-1",
    track: "fullstack",
    topic: "End-to-End Architecture",
    level: "mid",
    prompt:
      "Design the end-to-end flow for a file upload feature (up to 500MB videos) from a React frontend to cloud storage without overloading your API server.",
    followUp:
      "How do you show upload progress and handle failed chunks or expired URLs?",
    expectedConcepts: [
      "presigned",
      "direct",
      "s3",
      "chunk",
      "multipart",
      "webhook",
      "validation",
      "progress",
    ],
    idealHighlights: [
      "Uses pre-signed URLs for direct client-to-object-storage upload",
      "Handles multipart uploads, MIME/size validation, and completion callbacks",
    ],
  },
  {
    id: "fs-2",
    track: "fullstack",
    topic: "API Contracts",
    level: "mid",
    prompt:
      "How do you keep frontend TypeScript types, API validation, and backend schemas in sync as a team scales?",
    followUp:
      "How do you roll out a breaking API change without breaking older mobile or web clients?",
    expectedConcepts: [
      "schema",
      "zod",
      "openapi",
      "versioning",
      "backward",
      "contract",
      "validation",
    ],
    idealHighlights: [
      "Uses shared schemas (OpenAPI/Zod/tRPC) and runtime validation",
      "Applies expand-and-contract pattern or API versioning for zero-downtime",
    ],
  },
  {
    id: "fs-3",
    track: "fullstack",
    topic: "Database Modeling",
    level: "mid",
    prompt:
      "How would you model a multi-tenant SaaS database where organizations have users, roles, and isolated project data?",
    followUp:
      "What are the trade-offs between row-level isolation vs separate schemas or databases per tenant?",
    expectedConcepts: [
      "tenant",
      "foreign key",
      "rbac",
      "isolation",
      "index",
      "row level",
      "migration",
    ],
    idealHighlights: [
      "Compares shared DB + tenant_id + RLS vs schema/DB per tenant",
      "Includes composite indexes starting with tenant_id",
    ],
  },
  {
    id: "fs-4",
    track: "fullstack",
    topic: "CI/CD & Observability",
    level: "senior",
    prompt:
      "A user reports that 'saving a profile sometimes fails silently.' Walk me through how you trace this across frontend, API, and database.",
    followUp:
      "What structured logging and correlation IDs should be in place before this happens?",
    expectedConcepts: [
      "trace",
      "correlation",
      "logging",
      "metrics",
      "error boundary",
      "network",
      "sentry",
    ],
    idealHighlights: [
      "Uses request/trace IDs propagated from client to backend logs",
      "Checks client error handling, network status, and backend APM",
    ],
  },

  // SYSTEM DESIGN
  {
    id: "sd-1",
    track: "system-design",
    topic: "URL Shortener",
    level: "mid",
    prompt:
      "Design a scalable URL shortener like bit.ly supporting 100M daily active users. Cover data model, short code generation, caching, and analytics.",
    followUp:
      "How do you prevent collisions and handle hot-key redirects for viral links?",
    expectedConcepts: [
      "base62",
      "hash",
      "cache",
      "redis",
      "read heavy",
      "partition",
      "redirect",
      "analytics",
    ],
    idealHighlights: [
      "Estimates read-heavy ratio (e.g. 100:1) and sizes storage/QPS",
      "Uses Base62 / counter / KGS to avoid collisions and caches hot URLs",
      "Decouples click analytics via async queue",
    ],
  },
  {
    id: "sd-2",
    track: "system-design",
    topic: "Rate Limiter",
    level: "senior",
    prompt:
      "Design a distributed API rate limiter that sits in front of microservices. Compare Token Bucket, Sliding Window, and Fixed Window algorithms.",
    followUp:
      "How do you avoid race conditions when multiple gateway nodes update counters in Redis?",
    expectedConcepts: [
      "token bucket",
      "sliding window",
      "redis",
      "lua",
      "atomic",
      "429",
      "burst",
      "latency",
    ],
    idealHighlights: [
      "Explains burst handling in Token Bucket vs boundary spikes in Fixed Window",
      "Uses Redis Lua scripts for atomic read-modify-write",
      "Discusses fail-open vs fail-closed trade-offs",
    ],
  },
  {
    id: "sd-3",
    track: "system-design",
    topic: "Real-Time Chat",
    level: "mid",
    prompt:
      "Design a real-time 1-on-1 and group chat system like Slack or WhatsApp, including online presence and offline message delivery.",
    followUp:
      "How do you handle a group chat with 10,000 members without fan-out bottlenecks?",
    expectedConcepts: [
      "websocket",
      "pub sub",
      "presence",
      "heartbeat",
      "fan-out",
      "push",
      "ordering",
    ],
    idealHighlights: [
      "Uses persistent WebSockets + pub/sub routing between gateway servers",
      "Handles message ordering, read receipts, and push notifications when offline",
    ],
  },
  {
    id: "sd-4",
    track: "system-design",
    topic: "News Feed",
    level: "senior",
    prompt:
      "Design a social media home feed. How do you balance fan-out-on-write vs fan-out-on-read for users with millions of followers?",
    followUp:
      "How do you rank and paginate the feed without skipping or duplicating posts?",
    expectedConcepts: [
      "fan-out",
      "hybrid",
      "celebrity",
      "cursor",
      "pagination",
      "cache",
      "ranking",
    ],
    idealHighlights: [
      "Proposes hybrid fan-out (push for regular users, pull for celebrities)",
      "Uses cursor-based pagination instead of offset for live feeds",
    ],
  },

  // DSA
  {
    id: "dsa-1",
    track: "dsa",
    topic: "Arrays & Hashing",
    level: "junior",
    prompt:
      "Given an array of integers and a target sum, explain how you find two indices that add up to the target, and then how you generalize to 3Sum.",
    followUp:
      "What are the time and space complexity trade-offs if the input is already sorted?",
    expectedConcepts: [
      "hash map",
      "o(n)",
      "two pointer",
      "sort",
      "duplicate",
      "space",
      "edge case",
    ],
    idealHighlights: [
      "Uses hash map for O(n) time / O(n) space on 2Sum",
      "Uses sorting + two pointers for O(n^2) time on 3Sum with duplicate skipping",
    ],
  },
  {
    id: "dsa-2",
    track: "dsa",
    topic: "Sliding Window",
    level: "mid",
    prompt:
      "How do you find the length of the longest substring without repeating characters? Walk through your pointer movement and data structure choice.",
    followUp:
      "How does this pattern change if at most K distinct characters are allowed?",
    expectedConcepts: [
      "sliding window",
      "left",
      "right",
      "set",
      "map",
      "o(n)",
      "shrink",
    ],
    idealHighlights: [
      "Maintains [left, right] invariant with last-seen index map",
      "Achieves O(n) single-pass time and O(min(n, charset)) space",
    ],
  },
  {
    id: "dsa-3",
    track: "dsa",
    topic: "Trees & Graphs",
    level: "mid",
    prompt:
      "Compare BFS and DFS for finding the shortest path in an unweighted graph vs checking if a cycle exists.",
    followUp:
      "How do you prevent infinite loops in cyclic graphs, and when would you use topological sort?",
    expectedConcepts: [
      "bfs",
      "dfs",
      "queue",
      "stack",
      "visited",
      "shortest path",
      "cycle",
      "dag",
    ],
    idealHighlights: [
      "Explains BFS level-order guarantee for unweighted shortest path",
      "Tracks visited/visiting states for cycle detection and DAG ordering",
    ],
  },
  {
    id: "dsa-4",
    track: "dsa",
    topic: "Dynamic Programming",
    level: "senior",
    prompt:
      "How do you recognize when a problem is a good fit for Dynamic Programming, and how do you move from a recursive solution to space-optimized bottom-up DP?",
    followUp:
      "Walk me through defining the state and transition for Coin Change or Longest Increasing Subsequence.",
    expectedConcepts: [
      "overlapping subproblems",
      "optimal substructure",
      "memoization",
      "tabulation",
      "state",
      "transition",
      "base case",
    ],
    idealHighlights: [
      "Identifies overlapping subproblems and optimal substructure",
      "Clearly defines DP state, recurrence relation, base cases, and space compression",
    ],
  },

  // BEHAVIORAL
  {
    id: "bh-1",
    track: "behavioral",
    topic: "Conflict Resolution",
    level: "mid",
    prompt:
      "Tell me about a time you strongly disagreed with a teammate or manager on a technical decision. How did you handle it and what was the outcome?",
    followUp:
      "Looking back, what would you do differently to align stakeholders faster?",
    expectedConcepts: [
      "situation",
      "data",
      "listen",
      "trade-off",
      "compromise",
      "outcome",
      "learned",
    ],
    idealHighlights: [
      "Uses STAR structure with concrete context and personal ownership",
      "Relies on objective data/trade-offs rather than ego",
    ],
  },
  {
    id: "bh-2",
    track: "behavioral",
    topic: "Failure & Learning",
    level: "mid",
    prompt:
      "Describe a production incident or major bug you caused or owned. How did you respond under pressure and prevent it from happening again?",
    followUp:
      "How did you communicate status to non-technical stakeholders during the incident?",
    expectedConcepts: [
      "root cause",
      "mitigate",
      "postmortem",
      "blameless",
      "automation",
      "test",
      "communication",
    ],
    idealHighlights: [
      "Prioritizes fast mitigation first, then blameless root-cause analysis",
      "Implements systemic guardrails (tests, alerts, rollout checks)",
    ],
  },
  {
    id: "bh-3",
    track: "behavioral",
    topic: "Technical Ownership",
    level: "senior",
    prompt:
      "Tell me about an ambiguous project where requirements were unclear. How did you define scope, align the team, and ship on time?",
    followUp:
      "What did you explicitly decide to cut or defer to hit your milestone?",
    expectedConcepts: [
      "ambiguous",
      "stakeholder",
      "scope",
      "milestone",
      "trade-off",
      "impact",
      "metric",
    ],
    idealHighlights: [
      "Proactively clarifies goals, proposes phased milestones, and quantifies impact",
    ],
  },
  {
    id: "bh-4",
    track: "behavioral",
    topic: "Tight Deadlines",
    level: "junior",
    prompt:
      "Tell me about a time you had to learn a new technology or deliver a feature on a tight deadline. How did you prioritize your work?",
    followUp:
      "How did you balance shipping quickly without sacrificing code quality?",
    expectedConcepts: [
      "prioritize",
      "deadline",
      "scope",
      "communicate",
      "quality",
      "result",
    ],
    idealHighlights: [
      "Breaks work into critical path vs nice-to-haves and communicates early",
    ],
  },
];

export function selectQuestionsForSession(
  config: InterviewConfig
): InterviewQuestion[] {
  const durationMeta =
    DURATION_OPTIONS.find((d) => d.value === config.duration) ??
    DURATION_OPTIONS[1];
  const targetCount = durationMeta.questionCount;

  const trackQuestions = QUESTION_BANK.filter((q) => q.track === config.track);
  const promptWords = config.focusPrompt
    .toLowerCase()
    .split(/[^a-z0-9+#.-]+/)
    .filter((w) => w.length >= 2);

  const scored = trackQuestions.map((q) => {
    let relevance = 0;
    const searchable = `${q.topic} ${q.prompt} ${q.expectedConcepts.join(" ")}`.toLowerCase();
    for (const word of promptWords) {
      if (searchable.includes(word)) {
        relevance += 2;
      }
    }
    if (q.level === config.level) {
      relevance += 2;
    }
    return { q, relevance };
  });

  scored.sort((a, b) => b.relevance - a.relevance);

  const primary = scored.slice(0, targetCount).map((item) => item.q);

  if (primary.length < targetCount) {
    const usedIds = new Set(primary.map((q) => q.id));
    const extras = QUESTION_BANK.filter((q) => !usedIds.has(q.id)).slice(
      0,
      targetCount - primary.length
    );
    return [...primary, ...extras];
  }

  return primary;
}
