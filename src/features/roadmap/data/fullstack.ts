import type { RoadmapTrack } from "./types";

export const fullstackRoadmap: RoadmapTrack = {
  id: "fullstack",
  title: "Full Stack",
  lastUpdated: "Dec 30, 2026",
  accent: "sky",
  stackChoices: [
    {
      id: "frontend-framework",
      label: "Frontend",
      defaultOptionId: "react",
      options: [
        { id: "react", label: "React & Next.js" },
        { id: "vue", label: "Vue & Nuxt" },
      ],
    },
    {
      id: "backend-stack",
      label: "Backend",
      defaultOptionId: "node-ts",
      options: [
        { id: "node-ts", label: "Node.js & TypeScript" },
        { id: "python", label: "Python & FastAPI" },
      ],
    },
  ],
  levels: [
    {
      level: 1,
      slug: "html5",
      title: "HTML5",
      summary: "Learn how web pages are structured with clean, accessible HTML.",
      estimatedHours: 6,
    },
    {
      level: 2,
      slug: "css3",
      title: "CSS3 & Tailwind",
      summary: "Style web pages with modern layouts, responsive design, and Tailwind.",
      estimatedHours: 10,
    },
    {
      level: 3,
      slug: "git",
      title: "Git & GitHub",
      summary: "Track code changes, collaborate with branches, and open pull requests.",
      estimatedHours: 5,
    },
    {
      level: 4,
      slug: "javascript-typescript",
      title: "JavaScript & TypeScript",
      summary: "Add interactivity, fetch data from APIs, and write type-safe code.",
      estimatedHours: 18,
    },
    {
      level: 5,
      slug: "frontend-framework",
      title: "Frontend Framework",
      summary: "Build modern component-based web apps with React & Next.js or Vue & Nuxt.",
      estimatedHours: 22,
    },
    {
      level: 6,
      slug: "backend-runtime",
      title: "Backend Server",
      summary: "Build fast backend services with Node.js & TypeScript or Python & FastAPI.",
      estimatedHours: 18,
    },
    {
      level: 7,
      slug: "api-security",
      title: "APIs, Auth & Security",
      summary: "Design clean REST APIs, user login flows, and protect your app.",
      estimatedHours: 12,
    },
    {
      level: 8,
      slug: "postgresql",
      title: "PostgreSQL & Databases",
      summary: "Store, query, and scale application data reliably.",
      estimatedHours: 14,
    },
    {
      level: 9,
      slug: "deployment",
      title: "Docker & Deployment",
      summary: "Package your app with containers and deploy it to production.",
      estimatedHours: 10,
    },
  ],
  nodes: [
    {
      id: "fs-html",
      step: 1,
      level: 1,
      title: "HTML5",
      subtitle: "Web Page Structure",
      iconKey: "code",
      col: 0,
      row: 0,
      description:
        "Learn how browsers read HTML and how to structure accessible web pages.",
      topics: [
        "What is HTML",
        "Basic Structure of an HTML Page",
        "Headings, Paragraphs & Links",
        "Semantic Tags & Page Landmarks",
        "Images, Audio & Video",
        "Lists & Tables",
        "Forms & User Input",
        "Making Pages Accessible",
        "Basic SEO & Meta Tags",
      ],
      topicDetails: [
        {
          title: "What is HTML",
          subtopics: [
            "How the browser reads HTML",
            "Tags, elements & attributes",
            "HTML vs. CSS vs. JavaScript",
            "Creating your first index.html file",
          ],
        },
        {
          title: "Basic Structure of an HTML Page",
          subtopics: [
            "<!DOCTYPE html> and the <html> root",
            "What goes inside <head> vs. <body>",
            "Page title and character encoding",
            "How the DOM tree is built",
          ],
        },
        {
          title: "Headings, Paragraphs & Links",
          subtopics: [
            "Using h1 through h6 in proper order",
            "Paragraphs, line breaks & emphasis",
            "Internal vs. external links with <a>",
            "Opening links safely in new tabs",
          ],
        },
        {
          title: "Semantic Tags & Page Landmarks",
          subtopics: [
            "Why semantic HTML matters over <div>",
            "Using <header>, <nav> & <main>",
            "Using <article>, <section> & <aside>",
            "Structuring <footer> cleanly",
          ],
        },
        {
          title: "Images, Audio & Video",
          subtopics: [
            "Adding images with <img> and alt text",
            "Responsive images with srcset",
            "Embedding <video> and <audio>",
            "Using <figure> and <figcaption>",
          ],
        },
        {
          title: "Lists & Tables",
          subtopics: [
            "Ordered vs. unordered lists",
            "Navigation menus using lists",
            "Table rows, headers & data cells",
            "When to use tables (and when not to)",
          ],
        },
        {
          title: "Forms & User Input",
          subtopics: [
            "How <form> submits data",
            "Pairing <label> with <input>",
            "Common input types (email, password, date)",
            "Built-in validation (required, min, pattern)",
          ],
        },
        {
          title: "Making Pages Accessible",
          subtopics: [
            "How screen readers navigate pages",
            "Keyboard navigation & focus order",
            "When to use ARIA roles & labels",
            "Accessible buttons vs. clickable divs",
          ],
        },
        {
          title: "Basic SEO & Meta Tags",
          subtopics: [
            "Meta description & viewport tags",
            "Open Graph tags for link previews",
            "Canonical URLs",
            "Robots & sitemap basics",
          ],
        },
      ],
      qnaHref: "/fullstack/html",
    },
    {
      id: "fs-css",
      step: 2,
      level: 2,
      title: "CSS3 & Tailwind",
      subtitle: "Styling & Layouts",
      iconKey: "palette",
      col: 0,
      row: 1,
      description:
        "Learn how to style websites, build responsive layouts, and use Tailwind CSS.",
      topics: [
        "What is CSS & How It Works",
        "Colors, Fonts & Text Styling",
        "The Box Model",
        "Selectors & How Styles Override",
        "CSS Variables & Design Tokens",
        "Flexbox for 1D Layouts",
        "CSS Grid for 2D Layouts",
        "Making Sites Mobile-Friendly",
        "Transitions & Animations",
        "Tailwind CSS Basics",
      ],
      topicDetails: [
        {
          title: "What is CSS & How It Works",
          subtopics: [
            "How CSS connects to HTML",
            "Inline, internal & external stylesheets",
            "Rules, properties & values",
          ],
        },
        {
          title: "Colors, Fonts & Text Styling",
          subtopics: [
            "Hex, RGB & HSL color formats",
            "Readable contrast & dark mode colors",
            "Web fonts, font-size & line-height",
          ],
        },
        {
          title: "The Box Model",
          subtopics: [
            "Content, padding, border & margin",
            "Why box-sizing: border-box is essential",
            "Block vs. inline vs. inline-block",
          ],
        },
        {
          title: "Selectors & How Styles Override",
          subtopics: [
            "Tag, class & ID selectors",
            "How specificity is calculated",
            "What the cascade means",
          ],
        },
        {
          title: "CSS Variables & Design Tokens",
          subtopics: [
            "Defining variables in :root",
            "Reusing theme colors & spacing",
            "Switching themes with CSS variables",
          ],
        },
        {
          title: "Flexbox for 1D Layouts",
          subtopics: [
            "Main axis vs. cross axis",
            "justify-content & align-items",
            "flex-wrap, gap & flex-grow",
          ],
        },
        {
          title: "CSS Grid for 2D Layouts",
          subtopics: [
            "Defining columns & rows",
            "Using fr units and repeat()",
            "Responsive auto-fit card grids",
          ],
        },
        {
          title: "Making Sites Mobile-Friendly",
          subtopics: [
            "Mobile-first design approach",
            "Media queries & breakpoints",
            "Fluid sizing with clamp()",
          ],
        },
        {
          title: "Transitions & Animations",
          subtopics: [
            "Smooth hover effects with transition",
            "Transforms (translate, scale, rotate)",
            "Keyframe animations",
          ],
        },
        {
          title: "Tailwind CSS Basics",
          subtopics: [
            "Utility-first styling mindset",
            "Spacing, typography & color classes",
            "Responsive & dark mode prefixes (md:, dark:)",
          ],
        },
      ],
      qnaHref: "/fullstack/css",
    },
    {
      id: "fs-git",
      step: 3,
      level: 3,
      title: "Git & GitHub",
      subtitle: "Version Control",
      iconKey: "git",
      col: 0,
      row: 2,
      description:
        "Save code history safely, work on branches, and collaborate with teams.",
      topics: [
        "What is Version Control & Git",
        "Saving Changes (Add, Commit & Status)",
        "Working with Branches",
        "Connecting to GitHub (Push & Pull)",
        "Merging & Fixing Conflicts",
        "Pull Requests & Code Reviews",
        "Undoing Mistakes Safely",
        "Rebasing & Clean Commit History",
      ],
      topicDetails: [
        {
          title: "What is Version Control & Git",
          subtopics: [
            "Why developers use version control",
            "Git vs. GitHub",
            "Initializing a repository with git init",
          ],
        },
        {
          title: "Saving Changes (Add, Commit & Status)",
          subtopics: [
            "Working directory vs. staging area",
            "Writing clear commit messages",
            "Using .gitignore for unwanted files",
          ],
        },
        {
          title: "Working with Branches",
          subtopics: [
            "Why you shouldn't code directly on main",
            "Creating & switching branches",
            "Feature branch workflow",
          ],
        },
        {
          title: "Connecting to GitHub (Push & Pull)",
          subtopics: [
            "Cloning an existing repository",
            "Pushing local commits to GitHub",
            "Pulling teammate changes",
          ],
        },
        {
          title: "Merging & Fixing Conflicts",
          subtopics: [
            "How git merge combines branches",
            "Why merge conflicts happen",
            "Resolving conflicts step by step",
          ],
        },
        {
          title: "Pull Requests & Code Reviews",
          subtopics: [
            "Opening a clean Pull Request",
            "Reviewing diffs & leaving feedback",
            "Squash & merge vs. merge commit",
          ],
        },
        {
          title: "Undoing Mistakes Safely",
          subtopics: [
            "Stashing unfinished work (git stash)",
            "git restore vs. git reset vs. git revert",
            "Checking history with git log",
          ],
        },
        {
          title: "Rebasing & Clean Commit History",
          subtopics: [
            "Merge vs. rebase explained simply",
            "Interactive rebase to tidy commits",
            "Cherry-picking a single commit",
          ],
        },
      ],
    },
    {
      id: "fs-js",
      step: 4,
      level: 4,
      title: "JavaScript & TypeScript",
      subtitle: "Programming & Type Safety",
      iconKey: "typescript",
      col: 0,
      row: 3,
      description:
        "Understand how JavaScript runs, talk to APIs, and catch bugs early with TypeScript.",
      topics: [
        "What is JavaScript & How It Runs",
        "Variables, Data Types & Functions",
        "Arrays, Objects & Destructuring",
        "Working with the DOM & Events",
        "Understanding Scope & Closures",
        "Asynchronous JavaScript & the Event Loop",
        "Promises, async/await & Error Handling",
        "Fetching Data from APIs",
        "What is TypeScript & Why Use It",
        "Types, Interfaces & Unions",
        "Generics & Type Narrowing",
      ],
      topicDetails: [
        {
          title: "What is JavaScript & How It Runs",
          subtopics: [
            "JavaScript in the browser vs. Node.js",
            "Using the browser DevTools console",
            "Modules: import and export",
          ],
        },
        {
          title: "Variables, Data Types & Functions",
          subtopics: [
            "let, const, and why to avoid var",
            "Strings, numbers, booleans, null & undefined",
            "Arrow functions vs. regular functions",
          ],
        },
        {
          title: "Arrays, Objects & Destructuring",
          subtopics: [
            "map, filter, find & reduce",
            "Spread operator (...) & immutability",
            "Object & array destructuring",
          ],
        },
        {
          title: "Working with the DOM & Events",
          subtopics: [
            "Selecting & updating HTML elements",
            "Click, input & submit event listeners",
            "Event bubbling & delegation",
          ],
        },
        {
          title: "Understanding Scope & Closures",
          subtopics: [
            "Block scope vs. function scope",
            "What a closure is in plain English",
            "How the this keyword works",
          ],
        },
        {
          title: "Asynchronous JavaScript & the Event Loop",
          subtopics: [
            "Synchronous vs. asynchronous code",
            "Call stack, task queue & microtasks",
            "Why the UI freezes without async code",
          ],
        },
        {
          title: "Promises, async/await & Error Handling",
          subtopics: [
            "How Promises work (pending, fulfilled, rejected)",
            "Writing clean async/await functions",
            "try/catch & Promise.all",
          ],
        },
        {
          title: "Fetching Data from APIs",
          subtopics: [
            "Making GET and POST requests with fetch()",
            "Parsing JSON responses",
            "Handling loading & error states",
          ],
        },
        {
          title: "What is TypeScript & Why Use It",
          subtopics: [
            "Dynamic vs. static typing",
            "How TypeScript compiles to JavaScript",
            "Catching bugs in your editor",
          ],
        },
        {
          title: "Types, Interfaces & Unions",
          subtopics: [
            "Typing variables, functions & objects",
            "type vs. interface",
            "Union types & literal types",
          ],
        },
        {
          title: "Generics & Type Narrowing",
          subtopics: [
            "Writing reusable generic functions",
            "Narrowing types with typeof & in",
            "Built-in utility types (Partial, Pick, Omit)",
          ],
        },
      ],
      qnaHref: "/fullstack/javascript",
    },
    {
      id: "fs-react",
      step: 5,
      level: 5,
      choiceGroup: "frontend-framework",
      stackOption: "react",
      title: "React & Next.js",
      subtitle: "Frontend Track",
      iconKey: "react",
      col: 0,
      row: 4,
      description:
        "Build interactive UIs with React components and full-stack web apps with Next.js.",
      topics: [
        "What is React & Why Use Components",
        "JSX & Rendering Lists/Conditions",
        "Props & Component Composition",
        "Managing State with useState",
        "Side Effects & useEffect",
        "Custom Hooks & Refs",
        "Sharing State with Context",
        "What is Next.js & App Router",
        "Server Components vs. Client Components",
        "Data Fetching, Loading & Error UI",
        "Server Actions & Form Mutations",
      ],
      topicDetails: [
        {
          title: "What is React & Why Use Components",
          subtopics: [
            "Thinking in reusable UI components",
            "How React updates the screen (Virtual DOM)",
            "Creating a new React/Next.js app",
          ],
        },
        {
          title: "JSX & Rendering Lists/Conditions",
          subtopics: [
            "Writing HTML-like syntax in JavaScript",
            "Conditional rendering (&& and ternary)",
            "Rendering arrays with .map() and key props",
          ],
        },
        {
          title: "Props & Component Composition",
          subtopics: [
            "Passing data down via props",
            "The children prop for wrapper components",
            "Lifting state up to parent components",
          ],
        },
        {
          title: "Managing State with useState",
          subtopics: [
            "How state triggers re-renders",
            "Updating objects & arrays immutably",
            "Controlled inputs in forms",
          ],
        },
        {
          title: "Side Effects & useEffect",
          subtopics: [
            "When you need useEffect (and when you don't)",
            "Dependency arrays explained",
            "Cleaning up subscriptions & timers",
          ],
        },
        {
          title: "Custom Hooks & Refs",
          subtopics: [
            "Extracting reusable logic into custom hooks",
            "Accessing DOM elements with useRef",
            "Storing mutable values without re-rendering",
          ],
        },
        {
          title: "Sharing State with Context",
          subtopics: [
            "Avoiding prop drilling",
            "Creating a Context Provider & hook",
            "When to use Context vs. Zustand/Redux",
          ],
        },
        {
          title: "What is Next.js & App Router",
          subtopics: [
            "File-based routing with folders & page.tsx",
            "Shared layouts & navigation with <Link>",
            "Dynamic routes like /products/[id]",
          ],
        },
        {
          title: "Server Components vs. Client Components",
          subtopics: [
            "What runs on the server vs. browser",
            "When to add 'use client'",
            "Passing server data into client components",
          ],
        },
        {
          title: "Data Fetching, Loading & Error UI",
          subtopics: [
            "Fetching data directly in Server Components",
            "loading.tsx and Suspense boundaries",
            "error.tsx and not-found.tsx",
          ],
        },
        {
          title: "Server Actions & Form Mutations",
          subtopics: [
            "Submitting forms without manual API routes",
            "Revalidating cached data after updates",
            "Optimistic UI updates",
          ],
        },
      ],
    },
    {
      id: "fs-vue",
      step: 5,
      level: 5,
      choiceGroup: "frontend-framework",
      stackOption: "vue",
      title: "Vue & Nuxt",
      subtitle: "Frontend Track",
      iconKey: "layers",
      col: 0,
      row: 4,
      description:
        "Build reactive web interfaces with Vue 3 Composition API and Nuxt.",
      topics: [
        "What is Vue & Single-File Components",
        "Template Syntax & Directives",
        "Reactivity with ref & reactive",
        "Computed Properties & Watchers",
        "Props, Emits & Slots",
        "Reusable Logic with Composables",
        "Routing with Vue Router",
        "Global State with Pinia",
        "What is Nuxt & File-Based Routing",
        "SSR & Server Routes in Nuxt",
      ],
      topicDetails: [
        {
          title: "What is Vue & Single-File Components",
          subtopics: [
            "<template>, <script setup> & <style>",
            "How Vue's reactivity system works",
            "Creating a Vue 3 project",
          ],
        },
        {
          title: "Template Syntax & Directives",
          subtopics: [
            "v-if, v-else & v-show",
            "Rendering lists with v-for and :key",
            "Two-way binding with v-model",
          ],
        },
        {
          title: "Reactivity with ref & reactive",
          subtopics: [
            "When to use ref() vs. reactive()",
            "Why .value is needed in script",
            "Preserving reactivity with toRefs",
          ],
        },
        {
          title: "Computed Properties & Watchers",
          subtopics: [
            "Derived state with computed()",
            "Side effects with watch() & watchEffect()",
            "Component lifecycle hooks (onMounted)",
          ],
        },
        {
          title: "Props, Emits & Slots",
          subtopics: [
            "defineProps & defineEmits with TypeScript",
            "Named & scoped slots for flexible UI",
            "Component v-model patterns",
          ],
        },
        {
          title: "Reusable Logic with Composables",
          subtopics: [
            "Extracting shared state & logic",
            "Naming conventions (useFetch, useAuth)",
            "Handling cleanup inside composables",
          ],
        },
        {
          title: "Routing with Vue Router",
          subtopics: [
            "Static & dynamic route params",
            "Navigation with <RouterLink>",
            "Route guards for protected pages",
          ],
        },
        {
          title: "Global State with Pinia",
          subtopics: [
            "Defining stores with state, getters & actions",
            "Using stores inside components",
            "Persisting store state",
          ],
        },
        {
          title: "What is Nuxt & File-Based Routing",
          subtopics: [
            "pages/, layouts/ & auto-imports",
            "Data fetching with useFetch & useAsyncData",
            "SEO & head management",
          ],
        },
        {
          title: "SSR & Server Routes in Nuxt",
          subtopics: [
            "Server-side rendering vs. static generation",
            "Building API endpoints in server/api/",
            "Deploying a Nuxt app",
          ],
        },
      ],
    },
    {
      id: "fs-node",
      step: 6,
      level: 6,
      choiceGroup: "backend-stack",
      stackOption: "node-ts",
      title: "Node.js & TypeScript APIs",
      subtitle: "Backend Track",
      iconKey: "nodejs",
      col: 0,
      row: 5,
      description:
        "Build fast, type-safe backend servers and APIs using Node.js and TypeScript.",
      topics: [
        "What is Node.js & How a Backend Server Works",
        "Project Setup, Environment Variables & Config",
        "Building HTTP Routes with Express / Fastify",
        "Understanding Middleware",
        "Validating Requests with Zod",
        "Centralized Error Handling",
        "Working with Files & Streams",
        "Background Jobs & Scheduled Tasks",
        "Logging & Automated API Testing",
      ],
      topicDetails: [
        {
          title: "What is Node.js & How a Backend Server Works",
          subtopics: [
            "Client-server request/response cycle",
            "How Node.js handles concurrent requests",
            "Running TypeScript in Node (tsx / ts-node)",
          ],
        },
        {
          title: "Project Setup, Environment Variables & Config",
          subtopics: [
            "Using .env files safely (never commit secrets)",
            "Validating environment variables at startup",
            "Organizing routes, controllers & services",
          ],
        },
        {
          title: "Building HTTP Routes with Express / Fastify",
          subtopics: [
            "GET, POST, PUT, PATCH & DELETE routes",
            "Reading route params, query strings & JSON bodies",
            "Returning proper status codes & JSON",
          ],
        },
        {
          title: "Understanding Middleware",
          subtopics: [
            "How middleware runs before/after routes",
            "Logging, CORS & auth middleware",
            "Short-circuiting requests early",
          ],
        },
        {
          title: "Validating Requests with Zod",
          subtopics: [
            "Why you never trust client input",
            "Validating body, query & params schemas",
            "Inferring TypeScript types from Zod",
          ],
        },
        {
          title: "Centralized Error Handling",
          subtopics: [
            "Creating custom AppError classes",
            "Catching async errors cleanly",
            "Returning safe error messages in production",
          ],
        },
        {
          title: "Working with Files & Streams",
          subtopics: [
            "Handling file uploads",
            "Why streams matter for large files",
            "Storing files in S3 / object storage",
          ],
        },
        {
          title: "Background Jobs & Scheduled Tasks",
          subtopics: [
            "Sending emails & heavy tasks off the request thread",
            "Job queues & retries",
            "Running periodic cron jobs",
          ],
        },
        {
          title: "Logging & Automated API Testing",
          subtopics: [
            "Structured JSON logging (pino)",
            "Health check endpoints (/health)",
            "Testing routes with Vitest & Supertest",
          ],
        },
      ],
    },
    {
      id: "fs-python",
      step: 6,
      level: 6,
      choiceGroup: "backend-stack",
      stackOption: "python",
      title: "Python & FastAPI",
      subtitle: "Backend Track",
      iconKey: "python",
      col: 0,
      row: 5,
      description:
        "Build modern, high-performance Python backends with FastAPI and Pydantic.",
      topics: [
        "What is Python & Setting Up Virtual Environments",
        "Python Type Hints & Dataclasses",
        "Async Python (async & await)",
        "What is FastAPI & Your First Endpoint",
        "Path, Query & Request Body Validation",
        "Pydantic Schemas for Clean Data",
        "Dependency Injection with Depends()",
        "Middleware, CORS & Error Handling",
        "Testing FastAPI Apps with pytest",
      ],
      topicDetails: [
        {
          title: "What is Python & Setting Up Virtual Environments",
          subtopics: [
            "Why virtual environments isolate dependencies",
            "Managing packages with uv or pip",
            "Organizing a Python backend project",
          ],
        },
        {
          title: "Python Type Hints & Dataclasses",
          subtopics: [
            "Annotating functions, lists & dicts",
            "Optional, Union & Literal types",
            "Using dataclasses for clean data structures",
          ],
        },
        {
          title: "Async Python (async & await)",
          subtopics: [
            "Sync vs. async I/O in Python",
            "Running concurrent tasks with asyncio.gather",
            "Making async HTTP calls with httpx",
          ],
        },
        {
          title: "What is FastAPI & Your First Endpoint",
          subtopics: [
            "How FastAPI uses type hints automatically",
            "Running locally with uvicorn",
            "Interactive Swagger docs at /docs",
          ],
        },
        {
          title: "Path, Query & Request Body Validation",
          subtopics: [
            "GET, POST, PUT & DELETE routes",
            "Automatic 422 validation errors",
            "Returning custom HTTP status codes",
          ],
        },
        {
          title: "Pydantic Schemas for Clean Data",
          subtopics: [
            "Defining BaseModel classes",
            "Input schemas vs. response schemas",
            "Custom field validators & constraints",
          ],
        },
        {
          title: "Dependency Injection with Depends()",
          subtopics: [
            "Sharing database sessions per request",
            "Creating reusable auth dependencies",
            "Overriding dependencies in tests",
          ],
        },
        {
          title: "Middleware, CORS & Error Handling",
          subtopics: [
            "Configuring CORS for your frontend",
            "Lifespan startup & shutdown events",
            "Custom exception handlers",
          ],
        },
        {
          title: "Testing FastAPI Apps with pytest",
          subtopics: [
            "Using TestClient and AsyncClient",
            "Fixtures & test databases",
            "Testing happy paths and error cases",
          ],
        },
      ],
    },
    {
      id: "fs-api-security",
      step: 7,
      level: 7,
      title: "APIs, Auth & Security",
      subtitle: "Backend Essentials",
      iconKey: "shield",
      col: 0,
      row: 6,
      description:
        "Design predictable APIs, implement user authentication, and defend against common attacks.",
      topics: [
        "What is a REST API",
        "HTTP Methods, Status Codes & Pagination",
        "How Password Hashing Works",
        "Sessions & Cookies vs. JWT Tokens",
        "OAuth 2.0 & Social Login (Google / GitHub)",
        "User Roles & Permissions (RBAC)",
        "CORS, CSRF & XSS Explained",
        "Rate Limiting & Preventing SQL Injection",
      ],
      topicDetails: [
        {
          title: "What is a REST API",
          subtopics: [
            "Resources, endpoints & JSON payloads",
            "Naming conventions (/users, /orders/:id)",
            "API versioning basics",
          ],
        },
        {
          title: "HTTP Methods, Status Codes & Pagination",
          subtopics: [
            "2xx, 4xx & 5xx status codes",
            "Offset vs. cursor-based pagination",
            "Filtering, sorting & idempotency",
          ],
        },
        {
          title: "How Password Hashing Works",
          subtopics: [
            "Why you never store plain-text passwords",
            "Salting & slow hashing (Argon2 / bcrypt)",
            "Verifying passwords on login",
          ],
        },
        {
          title: "Sessions & Cookies vs. JWT Tokens",
          subtopics: [
            "How stateful sessions work",
            "How stateless JWTs work (Header, Payload, Signature)",
            "Why HttpOnly, Secure & SameSite cookies matter",
          ],
        },
        {
          title: "OAuth 2.0 & Social Login (Google / GitHub)",
          subtopics: [
            "Authorization Code flow step by step",
            "Access tokens vs. refresh tokens",
            "Linking OAuth accounts to users",
          ],
        },
        {
          title: "User Roles & Permissions (RBAC)",
          subtopics: [
            "Authentication (who you are) vs. Authorization (what you can do)",
            "Checking resource ownership",
            "Admin vs. member role guards",
          ],
        },
        {
          title: "CORS, CSRF & XSS Explained",
          subtopics: [
            "Why browsers block cross-origin requests (CORS)",
            "Preventing Cross-Site Scripting (XSS)",
            "Preventing Cross-Site Request Forgery (CSRF)",
          ],
        },
        {
          title: "Rate Limiting & Preventing SQL Injection",
          subtopics: [
            "Why parameterized queries stop SQL injection",
            "Protecting login routes with rate limiting",
            "Security headers (CSP, HSTS)",
          ],
        },
      ],
    },
    {
      id: "fs-postgres",
      step: 8,
      level: 8,
      title: "PostgreSQL & Databases",
      subtitle: "Data Storage & Modeling",
      iconKey: "postgres",
      col: 0,
      row: 7,
      description:
        "Design clean database tables, write fast SQL queries, and cache with Redis.",
      topics: [
        "What is a Relational Database & PostgreSQL",
        "Tables, Primary Keys & Foreign Keys",
        "Writing SQL Queries (SELECT, JOIN, GROUP BY)",
        "One-to-Many & Many-to-Many Relationships",
        "How Database Indexes Speed Up Queries",
        "Transactions & Preventing Race Conditions",
        "Using an ORM (Prisma / Drizzle / SQLAlchemy)",
        "Database Migrations",
        "Caching Basics with Redis",
      ],
      topicDetails: [
        {
          title: "What is a Relational Database & PostgreSQL",
          subtopics: [
            "SQL vs. NoSQL databases",
            "Why PostgreSQL is the industry default",
            "Running Postgres locally or in Docker",
          ],
        },
        {
          title: "Tables, Primary Keys & Foreign Keys",
          subtopics: [
            "Choosing column types (UUID, TEXT, TIMESTAMPTZ)",
            "Primary keys & unique constraints",
            "Connecting tables with foreign keys",
          ],
        },
        {
          title: "Writing SQL Queries (SELECT, JOIN, GROUP BY)",
          subtopics: [
            "Filtering with WHERE and sorting with ORDER BY",
            "INNER JOIN vs. LEFT JOIN",
            "Counting & aggregating with GROUP BY",
          ],
        },
        {
          title: "One-to-Many & Many-to-Many Relationships",
          subtopics: [
            "Modeling users & posts (1-to-many)",
            "Join tables for tags or memberships (many-to-many)",
            "Cascade deletes & soft deletes",
          ],
        },
        {
          title: "How Database Indexes Speed Up Queries",
          subtopics: [
            "Full table scan vs. index lookup",
            "Creating B-Tree & composite indexes",
            "Checking query speed with EXPLAIN ANALYZE",
          ],
        },
        {
          title: "Transactions & Preventing Race Conditions",
          subtopics: [
            "What ACID transactions guarantee",
            "BEGIN, COMMIT & ROLLBACK",
            "Preventing double-spending with row locks",
          ],
        },
        {
          title: "Using an ORM (Prisma / Drizzle / SQLAlchemy)",
          subtopics: [
            "Defining schemas in code",
            "Type-safe queries & relations",
            "Avoiding the N+1 query problem",
          ],
        },
        {
          title: "Database Migrations",
          subtopics: [
            "Tracking schema changes safely",
            "Adding columns without breaking running code",
            "Seeding development data",
          ],
        },
        {
          title: "Caching Basics with Redis",
          subtopics: [
            "When to cache data in memory",
            "Setting TTL (expiration times)",
            "Cache invalidation strategies",
          ],
        },
      ],
    },
    {
      id: "fs-deploy",
      step: 9,
      level: 9,
      title: "Docker & Deployment",
      subtitle: "Shipping to Production",
      iconKey: "docker",
      col: 0,
      row: 8,
      description:
        "Package your application consistently with Docker and automate deployments.",
      topics: [
        "What is Docker & Why Use Containers",
        "Writing a Dockerfile",
        "Running Multi-Container Apps with Compose",
        "Domains, DNS & HTTPS Explained",
        "Automated Checks with CI (GitHub Actions)",
        "Deploying Frontend & Backend to Production",
        "Monitoring Errors & Application Logs",
        "Rollbacks & Zero-Downtime Updates",
      ],
      topicDetails: [
        {
          title: "What is Docker & Why Use Containers",
          subtopics: [
            "Solving 'it works on my machine'",
            "Images vs. running containers",
            "Containers vs. Virtual Machines",
          ],
        },
        {
          title: "Writing a Dockerfile",
          subtopics: [
            "FROM, COPY, RUN & CMD",
            "Using layer caching for fast builds",
            "Multi-stage builds for small images",
          ],
        },
        {
          title: "Running Multi-Container Apps with Compose",
          subtopics: [
            "Running app + Postgres + Redis together",
            "Persistent volumes for database data",
            "Environment variables in docker-compose.yml",
          ],
        },
        {
          title: "Domains, DNS & HTTPS Explained",
          subtopics: [
            "Pointing a domain to your server (A / CNAME)",
            "Automatic SSL/TLS certificates",
            "Reverse proxies (Nginx / Caddy)",
          ],
        },
        {
          title: "Automated Checks with CI (GitHub Actions)",
          subtopics: [
            "Running lint, typecheck & tests on every PR",
            "Blocking broken merges automatically",
            "Caching dependencies in CI",
          ],
        },
        {
          title: "Deploying Frontend & Backend to Production",
          subtopics: [
            "Managed platforms (Vercel, Railway, Fly.io)",
            "Managing production secrets safely",
            "Running database migrations on deploy",
          ],
        },
        {
          title: "Monitoring Errors & Application Logs",
          subtopics: [
            "Tracking crashes with Sentry",
            "Reading server logs & health checks",
            "Setting up basic uptime alerts",
          ],
        },
        {
          title: "Rollbacks & Zero-Downtime Updates",
          subtopics: [
            "Preview deployments for testing",
            "Rolling back a bad release quickly",
            "Health checks before switching traffic",
          ],
        },
      ],
    },
  ],
  edges: [],
};
