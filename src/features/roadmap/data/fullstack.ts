import type { RoadmapTrack } from "./types";

export const fullstackRoadmap: RoadmapTrack = {
  id: "fullstack",
  title: "Full Stack",
  lastUpdated: "Dec 29, 2026",
  accent: "sky",
  levels: [
    {
      level: 1,
      slug: "web-foundations",
      title: "HTML & CSS Foundations",
      summary:
        "Master semantic, accessible markup and responsive modern layouts.",
      estimatedHours: 16,
    },
    {
      level: 2,
      slug: "js-ts",
      title: "JavaScript & TypeScript",
      summary:
        "Understand async JS internals and enforce strict static type safety.",
      estimatedHours: 22,
    },
    {
      level: 3,
      slug: "frontend-backend",
      title: "React, Next.js & Node.js APIs",
      summary:
        "Build full-stack web apps with Server Components, REST APIs, and authentication.",
      estimatedHours: 28,
    },
    {
      level: 4,
      slug: "data-deploy",
      title: "PostgreSQL & Cloud Deployment",
      summary:
        "Design indexed relational schemas and ship containerized apps via CI/CD.",
      estimatedHours: 20,
    },
  ],
  nodes: [
    {
      id: "fs-html",
      step: 1,
      level: 1,
      title: "HTML5",
      subtitle: "Structure & Semantics",
      iconKey: "code",
      col: 0,
      row: 0,
      description:
        "Semantic document structure, accessible forms, landmarks, and SEO markup.",
      whyItMatters:
        "Clean semantic HTML gives you accessibility, keyboard navigation, and SEO for free before writing a line of JavaScript.",
      topics: [
        "Semantic HTML5 & accessibility",
        "Forms, inputs & native validation",
        "ARIA roles & keyboard navigation",
        "Meta tags & SEO fundamentals",
      ],
      topicDetails: [
        {
          title: "Semantic HTML5 & accessibility",
          details:
            "Use header, nav, main, article, section, and proper heading hierarchy so screen readers parse pages accurately.",
          keyConcepts: ["Landmarks", "Heading order", "Screen readers"],
        },
        {
          title: "Forms, inputs & native validation",
          details:
            "Pair labels with inputs, pick semantic input types, and leverage native constraint attributes.",
          keyConcepts: ["label/for", "autocomplete", "required/pattern"],
        },
        {
          title: "ARIA roles & keyboard navigation",
          details:
            "Manage focus order, aria-expanded/aria-live states, and Escape/Enter handling for custom widgets.",
          keyConcepts: ["tabindex", "aria-live", "Focus trapping"],
        },
        {
          title: "Meta tags & SEO fundamentals",
          details:
            "Configure canonical URLs, Open Graph tags, and structured metadata for search engines and link previews.",
          keyConcepts: ["Open Graph", "Canonical URL", "Robots"],
        },
      ],
      qnaHref: "/fullstack/html",
    },
    {
      id: "fs-css",
      step: 2,
      level: 1,
      title: "CSS3",
      subtitle: "Layouts & Styling",
      iconKey: "palette",
      col: 1,
      row: 0,
      description:
        "Modern layouts with Flexbox and Grid, responsive breakpoints, and CSS variables.",
      whyItMatters:
        "Predictable layout and design-token systems let you build responsive UIs fast without fighting CSS specificity.",
      topics: [
        "Flexbox & CSS Grid layouts",
        "Responsive design & CSS variables",
        "Specificity, cascade & box model",
        "Animations & Tailwind CSS",
      ],
      topicDetails: [
        {
          title: "Flexbox & CSS Grid layouts",
          details:
            "Use Flexbox for 1D alignment and CSS Grid for 2D page layouts, auto-fit tracks, and gap spacing.",
          keyConcepts: ["flex-wrap", "grid-template-columns", "minmax()"],
        },
        {
          title: "Responsive design & CSS variables",
          details:
            "Build mobile-first breakpoints, fluid typography with clamp(), and theme tokens using custom properties.",
          keyConcepts: ["Media queries", "clamp()", "--css-vars"],
        },
        {
          title: "Specificity, cascade & box model",
          details:
            "Understand border-box sizing, stacking contexts (z-index), and cascade layers.",
          keyConcepts: ["box-sizing", "Stacking context", "@layer"],
        },
        {
          title: "Animations & Tailwind CSS",
          details:
            "Compose utility-first interfaces in Tailwind and craft smooth, GPU-friendly transitions.",
          keyConcepts: ["transform/opacity", "prefers-reduced-motion", "Tailwind"],
        },
      ],
      qnaHref: "/fullstack/css",
    },
    {
      id: "fs-js",
      step: 3,
      level: 2,
      title: "JavaScript",
      subtitle: "ES6+, Async & DOM",
      iconKey: "braces",
      col: 2,
      row: 0,
      description:
        "Core JavaScript mechanics: closures, event loop, Promises, and DOM APIs.",
      whyItMatters:
        "Every frontend framework and Node.js runtime builds directly on closures, prototypes, and the async event loop.",
      topics: [
        "Closures, scope & hoisting",
        "Event loop & microtasks",
        "Promises, async/await & fetch",
        "DOM manipulation & events",
      ],
      topicDetails: [
        {
          title: "Closures, scope & hoisting",
          details:
            "Master lexical scoping, TDZ with let/const, and how closures capture state in callbacks and hooks.",
          keyConcepts: ["Lexical scope", "TDZ", "Closure memory"],
        },
        {
          title: "Event loop & microtasks",
          details:
            "Trace execution order across the call stack, microtask queue (Promises), and macrotask queue (timers).",
          keyConcepts: ["Call stack", "Microtasks", "requestAnimationFrame"],
        },
        {
          title: "Promises, async/await & fetch",
          details:
            "Handle parallel requests with Promise.all/allSettled, AbortController cancellation, and HTTP error checks.",
          keyConcepts: ["Promise.allSettled", "AbortController", "try/catch"],
        },
        {
          title: "DOM manipulation & events",
          details:
            "Use event delegation, bubbling/capturing phases, and IntersectionObserver for performant UI behavior.",
          keyConcepts: ["Event delegation", "Bubbling", "IntersectionObserver"],
        },
      ],
      qnaHref: "/fullstack/javascript",
    },
    {
      id: "fs-ts",
      step: 4,
      level: 2,
      title: "TypeScript",
      subtitle: "Static Type Safety",
      iconKey: "shield",
      col: 3,
      row: 0,
      description:
        "Strict typing with interfaces, union types, generics, and type narrowing.",
      whyItMatters:
        "TypeScript catches API contract mismatches and null bugs at compile time across both frontend and backend.",
      topics: [
        "Interfaces, types & unions",
        "Generics & utility types",
        "Type narrowing & guards",
        "Strict tsconfig configuration",
      ],
      topicDetails: [
        {
          title: "Interfaces, types & unions",
          details:
            "Model domain states with discriminated unions instead of loose boolean flags.",
          keyConcepts: ["Discriminated unions", "readonly", "keyof"],
        },
        {
          title: "Generics & utility types",
          details:
            "Write reusable typed helpers using generics and built-ins like Pick, Omit, Partial, and Record.",
          keyConcepts: ["<T>", "Pick/Omit", "ReturnType"],
        },
        {
          title: "Type narrowing & guards",
          details:
            "Safely narrow unknown values with typeof, in, instanceof, and custom type predicate functions.",
          keyConcepts: ["unknown", "is Type", "Exhaustive never"],
        },
        {
          title: "Strict tsconfig configuration",
          details:
            "Enable strict, noUncheckedIndexedAccess, and isolatedModules to eliminate silent any leaks.",
          keyConcepts: ["strictNullChecks", "noUncheckedIndexedAccess"],
        },
      ],
    },
    {
      id: "fs-react",
      step: 5,
      level: 3,
      title: "React & Next.js",
      subtitle: "UI & App Router",
      iconKey: "atom",
      col: 0,
      row: 1,
      description:
        "Component architecture, hooks, Server Components, and Next.js routing.",
      whyItMatters:
        "Understanding rendering boundaries and data caching in React & Next.js is essential for fast, maintainable web apps.",
      topics: [
        "Hooks, state & effects",
        "Server vs Client Components",
        "App Router, layouts & caching",
        "Forms & optimistic updates",
      ],
      topicDetails: [
        {
          title: "Hooks, state & effects",
          details:
            "Keep state minimal, derive values during render, and avoid unnecessary useEffect synchronization bugs.",
          keyConcepts: ["useState", "useReducer", "Derived state"],
        },
        {
          title: "Server vs Client Components",
          details:
            "Push data fetching and heavy dependencies to Server Components while keeping interactivity in Client leaf nodes.",
          keyConcepts: ["RSC", "'use client'", "Serialization"],
        },
        {
          title: "App Router, layouts & caching",
          details:
            "Structure nested layouts, loading/error boundaries, and static vs dynamic route revalidation.",
          keyConcepts: ["layout.tsx", "Suspense", "revalidatePath"],
        },
        {
          title: "Forms & optimistic updates",
          details:
            "Build resilient mutations with Server Actions or API routes, pending states, and instant UI feedback.",
          keyConcepts: ["useTransition", "Optimistic UI", "Validation"],
        },
      ],
    },
    {
      id: "fs-node",
      step: 6,
      level: 3,
      title: "Node.js & APIs",
      subtitle: "REST, Auth & Validation",
      iconKey: "server",
      col: 1,
      row: 1,
      description:
        "HTTP APIs, middleware, schema validation, and session/JWT authentication.",
      whyItMatters:
        "Secure, well-structured APIs protect user data and keep client-server contracts predictable as features grow.",
      topics: [
        "REST routing & status codes",
        "JWT, cookies & OAuth flows",
        "Middleware & error handling",
        "Rate limiting & input validation",
      ],
      topicDetails: [
        {
          title: "REST routing & status codes",
          details:
            "Design resource-oriented endpoints with proper HTTP verbs, idempotency, pagination, and status codes.",
          keyConcepts: ["201/204/400/401/409", "Cursor pagination"],
        },
        {
          title: "JWT, cookies & OAuth flows",
          details:
            "Implement HttpOnly secure cookie sessions, refresh token rotation, and OAuth2 PKCE flows.",
          keyConcepts: ["HttpOnly cookies", "CSRF", "OAuth2 PKCE"],
        },
        {
          title: "Middleware & error handling",
          details:
            "Centralize auth checks, request logging, and structured error envelopes without leaking stack traces.",
          keyConcepts: ["Request ID", "Error middleware", "CORS"],
        },
        {
          title: "Rate limiting & input validation",
          details:
            "Validate request bodies/params with Zod schemas and throttle abusive traffic per IP or user.",
          keyConcepts: ["Zod", "Sliding window", "Sanitization"],
        },
      ],
    },
    {
      id: "fs-postgres",
      step: 7,
      level: 4,
      title: "PostgreSQL",
      subtitle: "Schemas & Indexes",
      iconKey: "database",
      col: 2,
      row: 1,
      description:
        "Relational modeling, SQL joins, indexing strategies, and migrations.",
      whyItMatters:
        "Most production bottlenecks are database query issues; knowing indexes and transactions saves teams from outages.",
      topics: [
        "Normalization & foreign keys",
        "Joins, aggregations & CTEs",
        "B-tree indexes & EXPLAIN",
        "Transactions & migrations",
      ],
      topicDetails: [
        {
          title: "Normalization & foreign keys",
          details:
            "Model 1:N and M:N relationships cleanly with constraints, cascading rules, and appropriate column types.",
          keyConcepts: ["3NF", "Foreign keys", "UUID vs BIGINT"],
        },
        {
          title: "Joins, aggregations & CTEs",
          details:
            "Write readable analytical and transactional queries using INNER/LEFT joins, GROUP BY, and window functions.",
          keyConcepts: ["LEFT JOIN", "CTE", "Window functions"],
        },
        {
          title: "B-tree indexes & EXPLAIN",
          details:
            "Read EXPLAIN ANALYZE plans to spot sequential scans and design composite or partial indexes.",
          keyConcepts: ["EXPLAIN ANALYZE", "Composite index", "Selectivity"],
        },
        {
          title: "Transactions & migrations",
          details:
            "Wrap multi-step writes in ACID transactions and ship zero-downtime schema migrations.",
          keyConcepts: ["ACID", "Deadlocks", "Expand-contract"],
        },
      ],
    },
    {
      id: "fs-docker",
      step: 8,
      level: 4,
      title: "Docker & Deploy",
      subtitle: "Containers & CI/CD",
      iconKey: "cloud",
      col: 3,
      row: 1,
      description:
        "Containerizing services, automated CI/CD pipelines, and production monitoring.",
      whyItMatters:
        "Consistent builds and automated checks let you deploy multiple times a day without breaking production.",
      topics: [
        "Multi-stage Dockerfiles",
        "GitHub Actions CI/CD",
        "Reverse proxies & HTTPS",
        "Logs, metrics & error tracking",
      ],
      topicDetails: [
        {
          title: "Multi-stage Dockerfiles",
          details:
            "Separate build dependencies from runtime images to produce small, fast, secure containers.",
          keyConcepts: ["Layer caching", "Alpine/slim", ".dockerignore"],
        },
        {
          title: "GitHub Actions CI/CD",
          details:
            "Automate typecheck, lint, unit tests, image builds, and deployments on every pull request and merge.",
          keyConcepts: ["Workflows", "Secrets", "Build cache"],
        },
        {
          title: "Reverse proxies & HTTPS",
          details:
            "Terminate TLS, configure security headers, and route traffic cleanly behind Nginx, Caddy, or a cloud load balancer.",
          keyConcepts: ["TLS", "Healthchecks", "Zero-downtime"],
        },
        {
          title: "Logs, metrics & error tracking",
          details:
            "Capture structured JSON logs, uptime alerts, and stack traces so you spot regressions before users report them.",
          keyConcepts: ["Structured logs", "Sentry", "Uptime probes"],
        },
      ],
    },
  ],
  edges: [
    { id: "e-fs-1", from: "fs-html", to: "fs-css" },
    { id: "e-fs-2", from: "fs-css", to: "fs-js" },
    { id: "e-fs-3", from: "fs-js", to: "fs-ts" },
    { id: "e-fs-4", from: "fs-ts", to: "fs-react" },
    { id: "e-fs-5", from: "fs-react", to: "fs-node" },
    { id: "e-fs-6", from: "fs-node", to: "fs-postgres" },
    { id: "e-fs-7", from: "fs-postgres", to: "fs-docker" },
  ],
};
