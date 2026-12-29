import type { RoadmapTrack } from "./types";

export const aiEngineerRoadmap: RoadmapTrack = {
  id: "ai-engineer",
  title: "AI Engineer",
  lastUpdated: "Dec 29, 2026",
  accent: "violet",
  levels: [
    {
      level: 1,
      slug: "foundations",
      title: "Python & Backend Foundations",
      summary:
        "Build async-first Python services and streaming HTTP APIs ready for LLM workloads.",
      estimatedHours: 18,
    },
    {
      level: 2,
      slug: "llm-core",
      title: "LLM APIs & Semantic Embeddings",
      summary:
        "Master structured model outputs, tool calling, and vector representations of text.",
      estimatedHours: 20,
    },
    {
      level: 3,
      slug: "rag-systems",
      title: "Vector Databases & RAG Pipelines",
      summary:
        "Index, retrieve, and rerank domain knowledge with grounded citations.",
      estimatedHours: 24,
    },
    {
      level: 4,
      slug: "agents-llmops",
      title: "AI Agents & Production LLMOps",
      summary:
        "Design bounded agent loops, automated eval suites, tracing, and safety guardrails.",
      estimatedHours: 26,
    },
  ],
  nodes: [
    {
      id: "ai-python",
      step: 1,
      level: 1,
      title: "Python",
      subtitle: "Typing & Async I/O",
      iconKey: "code",
      col: 0,
      row: 0,
      description:
        "Modern Python with type hints, async concurrency, and clean packaging.",
      whyItMatters:
        "AI systems are I/O-bound around model APIs and vector stores; strong typing and asyncio prevent runtime bugs and latency bottlenecks.",
      topics: [
        "Type hints & dataclasses",
        "asyncio & concurrent API calls",
        "Pydantic v2 validation",
        "uv & virtual environments",
      ],
      topicDetails: [
        {
          title: "Type hints & dataclasses",
          details:
            "Use PEP 484 annotations, TypedDict, Literal, and frozen dataclasses to model prompts, messages, and tool payloads cleanly.",
          keyConcepts: ["TypedDict", "Generics", "Protocol", "dataclasses"],
        },
        {
          title: "asyncio & concurrent API calls",
          details:
            "Run parallel LLM/embedding requests with asyncio.gather, TaskGroup, and semaphores to stay within rate limits.",
          keyConcepts: ["async/await", "asyncio.TaskGroup", "Semaphore"],
        },
        {
          title: "Pydantic v2 validation",
          details:
            "Validate untrusted LLM JSON outputs, enforce field constraints, and serialize schemas for structured output APIs.",
          keyConcepts: ["BaseModel", "Field", "model_validate_json"],
        },
        {
          title: "uv & virtual environments",
          details:
            "Manage reproducible lockfiles, Python versions, and fast dependency installs for local and Docker builds.",
          keyConcepts: ["pyproject.toml", "uv.lock", "venv isolation"],
        },
      ],
    },
    {
      id: "ai-fastapi",
      step: 2,
      level: 1,
      title: "FastAPI",
      subtitle: "Streaming & Services",
      iconKey: "server",
      col: 1,
      row: 0,
      description:
        "Production AI backends with SSE streaming, background tasks, and OpenAPI.",
      whyItMatters:
        "Users expect token-by-token streaming responses and resilient timeouts when calling external model providers.",
      topics: [
        "Async route handlers & DI",
        "Server-Sent Events streaming",
        "Request validation & timeouts",
        "Rate limiting & auth",
      ],
      topicDetails: [
        {
          title: "Async route handlers & DI",
          details:
            "Structure non-blocking endpoints with Depends() for shared HTTP clients, DB pools, and per-request context.",
          keyConcepts: ["Depends", "lifespan", "httpx.AsyncClient"],
        },
        {
          title: "Server-Sent Events streaming",
          details:
            "Stream LLM tokens to the browser in real time using StreamingResponse and async generators.",
          keyConcepts: ["text/event-stream", "StreamingResponse", "AsyncGenerator"],
        },
        {
          title: "Request validation & timeouts",
          details:
            "Enforce strict payload limits, connect/read timeouts, and graceful fallback responses on upstream 429/5xx errors.",
          keyConcepts: ["HTTPException", "Retry with backoff", "Timeouts"],
        },
        {
          title: "Rate limiting & auth",
          details:
            "Protect expensive LLM endpoints using API keys/JWTs and token-bucket rate limits per user.",
          keyConcepts: ["Bearer auth", "Token bucket", "Usage quotas"],
        },
      ],
    },
    {
      id: "ai-llm",
      step: 3,
      level: 2,
      title: "LLM APIs",
      subtitle: "Prompts & Tool Calling",
      iconKey: "sparkles",
      col: 2,
      row: 0,
      description:
        "Foundation model workflows: system prompts, structured JSON, and function calling.",
      whyItMatters:
        "Reliable AI features depend on deterministic schemas and tool contracts rather than fragile free-form text parsing.",
      topics: [
        "System prompts & few-shot",
        "Structured JSON outputs",
        "Function / tool calling",
        "Token budgets & sampling",
      ],
      topicDetails: [
        {
          title: "System prompts & few-shot",
          details:
            "Separate instructions from untrusted user input, define clear output rules, and anchor edge cases with 2–3 examples.",
          keyConcepts: ["Role separation", "Few-shot", "Delimiter patterns"],
        },
        {
          title: "Structured JSON outputs",
          details:
            "Constrain model responses to JSON Schema / Pydantic models so downstream code receives typed data.",
          keyConcepts: ["JSON Schema", "Strict mode", "Schema evolution"],
        },
        {
          title: "Function / tool calling",
          details:
            "Expose typed tools to the model, validate arguments before execution, and feed tool results back into context.",
          keyConcepts: ["Tool schemas", "Parallel tool calls", "Error recovery"],
        },
        {
          title: "Token budgets & sampling",
          details:
            "Control temperature, top_p, max_tokens, and prompt caching to balance determinism, latency, and cost.",
          keyConcepts: ["Temperature", "Prompt caching", "Context window"],
        },
      ],
      qnaHref: "/ai-engineer/llms",
    },
    {
      id: "ai-embeddings",
      step: 4,
      level: 2,
      title: "Embeddings",
      subtitle: "Vectors & Similarity",
      iconKey: "cpu",
      col: 3,
      row: 0,
      description:
        "Representing text as dense and sparse vectors for semantic matching.",
      whyItMatters:
        "Embeddings power semantic search, clustering, deduplication, and retrieval for RAG.",
      topics: [
        "Tokenization & context windows",
        "Dense vs sparse embeddings",
        "Cosine similarity & dot product",
        "Matryoshka & dimension tradeoffs",
      ],
      topicDetails: [
        {
          title: "Tokenization & context windows",
          details:
            "Understand BPE tokens, embedding model max token limits, and why truncation silently hurts retrieval quality.",
          keyConcepts: ["BPE", "Token counting", "Max input tokens"],
        },
        {
          title: "Dense vs sparse embeddings",
          details:
            "Compare semantic dense vectors against lexical sparse vectors (BM25/SPLADE) for exact IDs, SKUs, and acronyms.",
          keyConcepts: ["Dense vectors", "BM25", "SPLADE"],
        },
        {
          title: "Cosine similarity & dot product",
          details:
            "Choose the right distance metric and normalize vectors when comparing semantic closeness.",
          keyConcepts: ["Cosine", "L2 distance", "Unit normalization"],
        },
        {
          title: "Matryoshka & dimension tradeoffs",
          details:
            "Reduce storage and search latency by truncating Matryoshka embeddings (e.g., 1536 -> 512 dims) with minimal recall loss.",
          keyConcepts: ["MRL", "Quantization", "Memory vs recall"],
        },
      ],
    },
    {
      id: "ai-vectordb",
      step: 5,
      level: 3,
      title: "Vector Databases",
      subtitle: "pgvector & Qdrant",
      iconKey: "database",
      col: 0,
      row: 1,
      description:
        "Indexing and querying high-dimensional vectors with metadata filters.",
      whyItMatters:
        "Production retrieval requires fast approximate nearest-neighbor search combined with tenant, ACL, and date filters.",
      topics: [
        "HNSW vs IVF index tradeoffs",
        "Metadata pre/post-filtering",
        "pgvector & Qdrant setup",
        "Incremental indexing & sync",
      ],
      topicDetails: [
        {
          title: "HNSW vs IVF index tradeoffs",
          details:
            "Tune ef_construction, M, and ef_search to balance index build memory, query latency, and recall@k.",
          keyConcepts: ["ANN", "HNSW", "Recall@k"],
        },
        {
          title: "Metadata pre/post-filtering",
          details:
            "Apply tenant_id and permission filters during index traversal so filtered queries never return empty top-k results.",
          keyConcepts: ["Pre-filtering", "Payload indexes", "Multi-tenancy"],
        },
        {
          title: "pgvector & Qdrant setup",
          details:
            "Store vectors alongside relational data in Postgres (pgvector) or scale dedicated collections in Qdrant.",
          keyConcepts: ["pgvector HNSW", "Qdrant collections", "Upserts"],
        },
        {
          title: "Incremental indexing & sync",
          details:
            "Track document hashes and tombstones so updates and deletions stay synchronized with source data.",
          keyConcepts: ["Content hashing", "Idempotent upserts", "Deletions"],
        },
      ],
    },
    {
      id: "ai-rag",
      step: 6,
      level: 3,
      title: "RAG Pipelines",
      subtitle: "Chunking & Reranking",
      iconKey: "search",
      col: 1,
      row: 1,
      description:
        "Document parsing, chunking, hybrid search, reranking, and grounded citations.",
      whyItMatters:
        "Most RAG failures come from poor chunking and retrieval—not the generator LLM.",
      topics: [
        "Chunking & overlap strategies",
        "Hybrid BM25 + vector search",
        "Cross-encoder reranking",
        "Citations & grounding checks",
      ],
      topicDetails: [
        {
          title: "Chunking & overlap strategies",
          details:
            "Split by document structure (headings, tables, code blocks) with contextual headers rather than blind character slicing.",
          keyConcepts: ["Semantic chunking", "Parent-child chunks", "Overlap"],
        },
        {
          title: "Hybrid BM25 + vector search",
          details:
            "Combine keyword and semantic results using Reciprocal Rank Fusion (RRF) for higher recall across diverse queries.",
          keyConcepts: ["RRF", "Query rewriting", "Hybrid retrieval"],
        },
        {
          title: "Cross-encoder reranking",
          details:
            "Retrieve top-50 candidates cheaply, then rerank the top-5 with a cross-encoder before stuffing the prompt.",
          keyConcepts: ["Bi-encoder vs Cross-encoder", "Top-K precision"],
        },
        {
          title: "Citations & grounding checks",
          details:
            "Attach chunk IDs to generated claims and instruct the model to abstain when evidence is missing.",
          keyConcepts: ["Inline citations", "Abstention", "Faithfulness"],
        },
      ],
    },
    {
      id: "ai-agents",
      step: 7,
      level: 4,
      title: "AI Agents",
      subtitle: "Tool Loops & Memory",
      iconKey: "bot",
      col: 2,
      row: 1,
      description:
        "Bounded agent workflows with state, tool execution, and human-in-the-loop.",
      whyItMatters:
        "Unbounded loops burn tokens and fail unpredictably; reliable agents use explicit state machines and strict budgets.",
      topics: [
        "State-machine tool loops",
        "Short & long-term memory",
        "MCP & tool integrations",
        "Guardrails & max-step limits",
      ],
      topicDetails: [
        {
          title: "State-machine tool loops",
          details:
            "Model multi-step workflows as explicit graphs/states (plan -> act -> observe -> verify) with deterministic transitions.",
          keyConcepts: ["ReAct", "State graphs", "Checkpointing"],
        },
        {
          title: "Short & long-term memory",
          details:
            "Manage sliding conversation windows, summary compaction, and persistent user/session memory stores.",
          keyConcepts: ["Context compaction", "Episodic memory", "State store"],
        },
        {
          title: "MCP & tool integrations",
          details:
            "Connect agents safely to databases, APIs, and Model Context Protocol servers with least-privilege scopes.",
          keyConcepts: ["MCP", "Tool sandboxing", "Idempotency"],
        },
        {
          title: "Guardrails & max-step limits",
          details:
            "Cap max iterations, token spend, and require human approval before destructive writes or external side effects.",
          keyConcepts: ["Human-in-the-loop", "Step budgets", "Circuit breakers"],
        },
      ],
    },
    {
      id: "ai-evals",
      step: 8,
      level: 4,
      title: "Evals & LLMOps",
      subtitle: "Benchmarks & Tracing",
      iconKey: "gauge",
      col: 3,
      row: 1,
      description:
        "Golden test sets, automated evals, latency/cost tracing, and prompt safety.",
      whyItMatters:
        "You cannot ship prompt or model changes confidently without regression benchmarks and production observability.",
      topics: [
        "Golden datasets & assertions",
        "LLM-as-a-judge rubrics",
        "Trace logging & cost tracking",
        "Prompt injection defenses",
      ],
      topicDetails: [
        {
          title: "Golden datasets & assertions",
          details:
            "Curate real production failure cases into versioned datasets with deterministic code assertions and retrieval metrics.",
          keyConcepts: ["Recall@K", "MRR", "CI regression gates"],
        },
        {
          title: "LLM-as-a-judge rubrics",
          details:
            "Score faithfulness, relevance, and tone using calibrated judge prompts validated against human labels.",
          keyConcepts: ["Rubric scoring", "Pairwise evals", "Calibration"],
        },
        {
          title: "Trace logging & cost tracking",
          details:
            "Capture spans for retrieval, tool calls, latency (TTFT), and token costs per feature and user.",
          keyConcepts: ["OpenTelemetry", "TTFT", "Token accounting"],
        },
        {
          title: "Prompt injection defenses",
          details:
            "Harden apps against indirect prompt injection, PII leakage, and unauthorized tool invocation.",
          keyConcepts: ["Input/output filters", "Least privilege", "Red teaming"],
        },
      ],
    },
  ],
  edges: [
    { id: "e-ai-1", from: "ai-python", to: "ai-fastapi" },
    { id: "e-ai-2", from: "ai-fastapi", to: "ai-llm" },
    { id: "e-ai-3", from: "ai-llm", to: "ai-embeddings" },
    { id: "e-ai-4", from: "ai-embeddings", to: "ai-vectordb" },
    { id: "e-ai-5", from: "ai-vectordb", to: "ai-rag" },
    { id: "e-ai-6", from: "ai-rag", to: "ai-agents" },
    { id: "e-ai-7", from: "ai-agents", to: "ai-evals" },
  ],
};
