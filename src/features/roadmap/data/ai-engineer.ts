import type { RoadmapTrack } from "./types";

export const aiEngineerRoadmap: RoadmapTrack = {
  id: "ai-engineer",
  title: "AI Engineer",
  lastUpdated: "Dec 30, 2026",
  accent: "violet",
  levels: [
    {
      level: 1,
      slug: "python",
      title: "Python Foundations",
      summary: "Learn modern typed Python, virtual environments, and async I/O.",
      estimatedHours: 10,
    },
    {
      level: 2,
      slug: "fastapi",
      title: "FastAPI & Streaming",
      summary: "Build fast AI backend services with real-time token streaming.",
      estimatedHours: 8,
    },
    {
      level: 3,
      slug: "llm-fundamentals",
      title: "LLM Fundamentals",
      summary: "Understand what LLMs are, how they learn, and how to pick the right model.",
      estimatedHours: 10,
    },
    {
      level: 4,
      slug: "prompting-embeddings",
      title: "Prompting, Tools & Embeddings",
      summary: "Control model outputs with structured JSON, tool calling, and embeddings.",
      estimatedHours: 10,
    },
    {
      level: 5,
      slug: "vector-databases",
      title: "Vector Databases",
      summary: "Store and search semantic embeddings at scale with pgvector and Qdrant.",
      estimatedHours: 10,
    },
    {
      level: 6,
      slug: "rag-pipelines",
      title: "RAG Pipelines",
      summary: "Connect LLMs to your own documents with chunking, hybrid search, and citations.",
      estimatedHours: 14,
    },
    {
      level: 7,
      slug: "ai-agents",
      title: "AI Agents & MCP",
      summary: "Build reliable tool-using agents with memory, MCP, and safety limits.",
      estimatedHours: 14,
    },
    {
      level: 8,
      slug: "evals-llmops",
      title: "Evals & LLMOps",
      summary: "Measure quality, trace latency and costs, and defend against prompt injection.",
      estimatedHours: 12,
    },
  ],
  nodes: [
    {
      id: "ai-python",
      step: 1,
      level: 1,
      title: "Python",
      subtitle: "Typing & Async I/O",
      iconKey: "python",
      col: 0,
      row: 0,
      description:
        "Modern Python with type hints, async concurrency, and clean packaging.",
      topics: [
        "What is Python & Setting Up Your Environment",
        "Python Type Hints & Dataclasses",
        "Working with JSON, Files & APIs",
        "Async Python (async & await)",
        "Calling Multiple AI APIs in Parallel",
        "Validating AI Outputs with Pydantic",
        "Logging & Writing Tests with pytest",
      ],
      topicDetails: [
        {
          title: "What is Python & Setting Up Your Environment",
          subtopics: [
            "Why Python is the language of AI",
            "Virtual environments & isolating dependencies",
            "Fast package management with uv",
          ],
        },
        {
          title: "Python Type Hints & Dataclasses",
          subtopics: [
            "Annotating functions, lists & dicts",
            "TypedDict, Literal & Optional types",
            "Modeling messages & payloads with dataclasses",
          ],
        },
        {
          title: "Working with JSON, Files & APIs",
          subtopics: [
            "Reading & writing JSON safely",
            "Making HTTP requests with httpx",
            "Managing API keys with .env files",
          ],
        },
        {
          title: "Async Python (async & await)",
          subtopics: [
            "Why AI apps are I/O-bound",
            "How the asyncio event loop works",
            "Sync vs. async functions",
          ],
        },
        {
          title: "Calling Multiple AI APIs in Parallel",
          subtopics: [
            "Running concurrent requests with asyncio.gather",
            "Limiting concurrency with semaphores",
            "Handling rate limits & retries with backoff",
          ],
        },
        {
          title: "Validating AI Outputs with Pydantic",
          subtopics: [
            "Why untrusted LLM JSON needs validation",
            "Defining BaseModel schemas",
            "Parsing & validating with model_validate_json",
          ],
        },
        {
          title: "Logging & Writing Tests with pytest",
          subtopics: [
            "Structured logging for AI pipelines",
            "Writing unit tests with pytest",
            "Mocking LLM API calls in tests",
          ],
        },
      ],
    },
    {
      id: "ai-fastapi",
      step: 2,
      level: 2,
      title: "FastAPI",
      subtitle: "Streaming & Services",
      iconKey: "fastapi",
      col: 0,
      row: 1,
      description:
        "Production AI backends with token streaming, timeouts, and API security.",
      topics: [
        "What is FastAPI & Building Your First Route",
        "Request & Response Schemas",
        "Dependency Injection with Depends()",
        "Streaming AI Tokens with Server-Sent Events",
        "Timeouts, Cancellation & Fallbacks",
        "Background Tasks & Job Queues",
        "Rate Limiting & API Key Auth",
      ],
      topicDetails: [
        {
          title: "What is FastAPI & Building Your First Route",
          subtopics: [
            "Why FastAPI fits AI services",
            "Async route handlers & uvicorn",
            "Automatic interactive docs at /docs",
          ],
        },
        {
          title: "Request & Response Schemas",
          subtopics: [
            "Validating chat payloads with Pydantic",
            "Returning clean JSON & status codes",
            "Handling validation errors",
          ],
        },
        {
          title: "Dependency Injection with Depends()",
          subtopics: [
            "Sharing AI clients across requests",
            "Lifespan startup & shutdown hooks",
            "Per-request auth & user context",
          ],
        },
        {
          title: "Streaming AI Tokens with Server-Sent Events",
          subtopics: [
            "Why users expect word-by-word streaming",
            "Using StreamingResponse & async generators",
            "Reading SSE streams in the browser",
          ],
        },
        {
          title: "Timeouts, Cancellation & Fallbacks",
          subtopics: [
            "Setting strict provider timeouts",
            "Stopping generation if the user disconnects",
            "Falling back to a backup model",
          ],
        },
        {
          title: "Background Tasks & Job Queues",
          subtopics: [
            "Offloading document indexing",
            "FastAPI BackgroundTasks vs. worker queues",
            "Tracking job status",
          ],
        },
        {
          title: "Rate Limiting & API Key Auth",
          subtopics: [
            "Protecting endpoints from abuse",
            "Per-user token & request quotas",
            "CORS configuration for frontends",
          ],
        },
      ],
    },
    {
      id: "ai-llm",
      step: 3,
      level: 3,
      title: "LLM Fundamentals",
      subtitle: "How Models Work & Model Selection",
      iconKey: "brain",
      col: 0,
      row: 2,
      description:
        "Understand how Large Language Models work internally, how they generate text, and how to choose the right model.",
      topics: [
        "What an LLM Actually Is",
        "Tokenization",
        "Inside an LLM: Embeddings, Attention & Transformers",
        "How LLMs Learn",
        "How LLM Inference Works",
        "Sampling & Generation Parameters",
        "Reasoning Models & Test-Time Compute",
        "The Context Window",
        "LLM Capabilities & Failure Modes",
        "Understanding the Model Landscape",
        "Benchmarks & Leaderboards",
        "Choosing the Right Model",
      ],
      topicDetails: [
        {
          title: "What an LLM Actually Is",
          subtopics: [
            "Next-token prediction",
            "What an LLM is not",
            "Why one model does many tasks",
            "Where capability comes from",
          ],
        },
        {
          title: "Tokenization",
          subtopics: [
            "Words vs. subword tokens (BPE)",
            "Why token count differs from word count",
            "How tokenization affects cost & math/code",
          ],
        },
        {
          title: "Inside an LLM: Embeddings, Attention & Transformers",
          subtopics: [
            "Turning tokens into embedding vectors",
            "Self-attention: how words relate to each other",
            "Transformer layers & feed-forward networks",
          ],
        },
        {
          title: "How LLMs Learn",
          subtopics: [
            "Pre-training on internet-scale text",
            "Supervised Fine-Tuning (SFT) for instructions",
            "RLHF & alignment for helpfulness and safety",
          ],
        },
        {
          title: "How LLM Inference Works",
          subtopics: [
            "Prefill phase vs. decode phase",
            "Autoregressive token-by-token generation",
            "KV cache & why latency scales with context",
          ],
        },
        {
          title: "Sampling & Generation Parameters",
          subtopics: [
            "Temperature: creativity vs. determinism",
            "Top-p (nucleus) & top-k sampling",
            "Max tokens & stop sequences",
          ],
        },
        {
          title: "Reasoning Models & Test-Time Compute",
          subtopics: [
            "Thinking before answering (chain-of-thought)",
            "Trading extra inference time for accuracy",
            "When to use reasoning vs. standard models",
          ],
        },
        {
          title: "The Context Window",
          subtopics: [
            "What fits in the context window",
            "Lost-in-the-middle & context rot",
            "Cost & latency tradeoffs of long prompts",
          ],
        },
        {
          title: "LLM Capabilities & Failure Modes",
          subtopics: [
            "Why LLMs hallucinate confidently",
            "Knowledge cutoffs & stale facts",
            "Sycophancy & prompt sensitivity",
          ],
        },
        {
          title: "Understanding the Model Landscape",
          subtopics: [
            "Frontier closed models vs. open-weights models",
            "Flagship vs. mini/flash/fast tiers",
            "Multimodal (vision, audio) capabilities",
          ],
        },
        {
          title: "Benchmarks & Leaderboards",
          subtopics: [
            "Coding, reasoning & knowledge benchmarks",
            "Human preference arenas (Chatbot Arena)",
            "Why public benchmarks can be gamed",
          ],
        },
        {
          title: "Choosing the Right Model",
          subtopics: [
            "Balancing quality, speed & cost",
            "Model routing: small models for simple tasks",
            "Testing on your own real examples",
          ],
        },
      ],
      qnaHref: "/ai-engineer/llms",
    },
    {
      id: "ai-embeddings",
      step: 4,
      level: 4,
      title: "Prompting, Tool Calling & Embeddings",
      subtitle: "Structured Outputs & Vectors",
      iconKey: "sparkles",
      col: 0,
      row: 3,
      description:
        "Get reliable structured outputs, connect LLMs to functions, and represent meaning as vectors.",
      topics: [
        "Writing Clear System Prompts",
        "Few-Shot Examples & Formatting",
        "Getting Reliable Structured JSON Outputs",
        "How Function / Tool Calling Works",
        "Prompt Caching & Cost Optimization",
        "What Are Text Embeddings",
        "Measuring Similarity (Cosine & Dot Product)",
        "Choosing Embedding Models & Dimensions",
      ],
      topicDetails: [
        {
          title: "Writing Clear System Prompts",
          subtopics: [
            "System vs. user vs. assistant roles",
            "Giving clear instructions & constraints",
            "Separating instructions from untrusted user data",
          ],
        },
        {
          title: "Few-Shot Examples & Formatting",
          subtopics: [
            "Teaching edge cases with 2–5 examples",
            "Using XML tags or Markdown sections",
            "Iterative prompt refinement",
          ],
        },
        {
          title: "Getting Reliable Structured JSON Outputs",
          subtopics: [
            "JSON mode vs. strict schema outputs",
            "Enforcing Pydantic / Zod schemas",
            "Handling refusals & malformed responses",
          ],
        },
        {
          title: "How Function / Tool Calling Works",
          subtopics: [
            "Defining tool schemas for the model",
            "Executing the function in your code",
            "Returning tool results back to the LLM",
          ],
        },
        {
          title: "Prompt Caching & Cost Optimization",
          subtopics: [
            "Caching static system prompts & docs",
            "Batch APIs for offline workloads",
            "Trimming unnecessary tokens",
          ],
        },
        {
          title: "What Are Text Embeddings",
          subtopics: [
            "Turning text into lists of numbers",
            "Why similar meanings sit close together",
            "Dense vs. sparse (keyword) vectors",
          ],
        },
        {
          title: "Measuring Similarity (Cosine & Dot Product)",
          subtopics: [
            "Cosine similarity explained visually",
            "Dot product & Euclidean distance",
            "Normalized vectors",
          ],
        },
        {
          title: "Choosing Embedding Models & Dimensions",
          subtopics: [
            "OpenAI, Cohere & open-source embeddings",
            "Matryoshka dimensions & storage savings",
            "Multimodal & code embeddings",
          ],
        },
      ],
    },
    {
      id: "ai-vectordb",
      step: 5,
      level: 5,
      title: "Vector Databases",
      subtitle: "pgvector & Qdrant",
      iconKey: "database",
      col: 0,
      row: 4,
      description:
        "Store millions of embeddings and search them in milliseconds.",
      topics: [
        "What is a Vector Database",
        "Exact Search vs. Approximate Nearest Neighbor",
        "How HNSW & IVF Indexes Work",
        "Filtering by Metadata",
        "Using pgvector Inside PostgreSQL",
        "Dedicated Vector Stores (Qdrant / Pinecone)",
        "Multi-Tenant Isolation & Namespaces",
        "Keeping Indexes Synced with Source Data",
      ],
      topicDetails: [
        {
          title: "What is a Vector Database",
          subtopics: [
            "Why regular SQL indexes don't work on vectors",
            "Storing vectors alongside text & metadata",
            "When pgvector is enough vs. dedicated stores",
          ],
        },
        {
          title: "Exact Search vs. Approximate Nearest Neighbor",
          subtopics: [
            "Why exact scan gets slow at scale",
            "Speed vs. recall tradeoffs in ANN",
            "Measuring search quality",
          ],
        },
        {
          title: "How HNSW & IVF Indexes Work",
          subtopics: [
            "HNSW graph layers explained simply",
            "IVF clustering & memory tradeoffs",
            "Vector quantization to save RAM",
          ],
        },
        {
          title: "Filtering by Metadata",
          subtopics: [
            "Filtering by user_id, date, or category",
            "Pre-filtering vs. post-filtering",
            "Avoiding empty result sets",
          ],
        },
        {
          title: "Using pgvector Inside PostgreSQL",
          subtopics: [
            "Enabling the vector extension",
            "Creating HNSW indexes in SQL",
            "Joining vector results with relational tables",
          ],
        },
        {
          title: "Dedicated Vector Stores (Qdrant / Pinecone)",
          subtopics: [
            "Collections, points & payloads",
            "Managed vs. self-hosted Qdrant",
            "Hybrid sparse + dense collections",
          ],
        },
        {
          title: "Multi-Tenant Isolation & Namespaces",
          subtopics: [
            "Preventing data leaks between customers",
            "Partitioning by tenant ID",
            "Access control before retrieval",
          ],
        },
        {
          title: "Keeping Indexes Synced with Source Data",
          subtopics: [
            "Handling document updates & deletions",
            "Content hashing to skip unchanged docs",
            "Incremental re-indexing pipelines",
          ],
        },
      ],
    },
    {
      id: "ai-rag",
      step: 6,
      level: 6,
      title: "RAG Pipelines",
      subtitle: "Chunking, Retrieval & Citations",
      iconKey: "search",
      col: 0,
      row: 5,
      description:
        "Give LLMs accurate, up-to-date answers grounded in your own documents.",
      topics: [
        "What is RAG (Retrieval-Augmented Generation)",
        "Parsing PDFs, Docs & Web Pages",
        "Chunking Strategies & Overlap",
        "Query Rewriting & Expansion",
        "Hybrid Search (Keywords + Vectors)",
        "Reranking Results for Higher Accuracy",
        "Grounded Answers & Clickable Citations",
        "Measuring Retrieval Quality",
      ],
      topicDetails: [
        {
          title: "What is RAG (Retrieval-Augmented Generation)",
          subtopics: [
            "RAG vs. fine-tuning vs. long context",
            "Indexing pipeline vs. query pipeline",
            "Common reasons RAG fails",
          ],
        },
        {
          title: "Parsing PDFs, Docs & Web Pages",
          subtopics: [
            "Extracting clean text from messy PDFs",
            "Preserving tables, headings & code blocks",
            "Attaching source URLs & page numbers",
          ],
        },
        {
          title: "Chunking Strategies & Overlap",
          subtopics: [
            "Why chunk size matters",
            "Fixed-size vs. recursive vs. semantic chunking",
            "Parent-child chunks & contextual prefixes",
          ],
        },
        {
          title: "Query Rewriting & Expansion",
          subtopics: [
            "Fixing ambiguous follow-up questions",
            "Generating multiple search queries",
            "HyDE (Hypothetical Document Embeddings)",
          ],
        },
        {
          title: "Hybrid Search (Keywords + Vectors)",
          subtopics: [
            "Why vector search misses exact part numbers/names",
            "Combining BM25 keyword search + vectors",
            "Reciprocal Rank Fusion (RRF)",
          ],
        },
        {
          title: "Reranking Results for Higher Accuracy",
          subtopics: [
            "Two-stage retrieval: fast recall, then rerank",
            "How cross-encoder rerankers work",
            "Cutting noise before sending to the LLM",
          ],
        },
        {
          title: "Grounded Answers & Clickable Citations",
          subtopics: [
            "Instructing the model to cite chunk IDs",
            "Saying 'I don't know' when context is missing",
            "Rendering inline source links in the UI",
          ],
        },
        {
          title: "Measuring Retrieval Quality",
          subtopics: [
            "Recall@K, Precision@K & MRR",
            "Separating retrieval bugs from generation bugs",
            "Testing with real user questions",
          ],
        },
      ],
    },
    {
      id: "ai-agents",
      step: 7,
      level: 7,
      title: "AI Agents & MCP",
      subtitle: "Tool Loops & Memory",
      iconKey: "bot",
      col: 0,
      row: 6,
      description:
        "Build reliable agents that plan, use tools, and stay within safe boundaries.",
      topics: [
        "Workflows vs. Autonomous Agents",
        "How Agent Tool Loops Work",
        "Handling Tool Errors & Retries",
        "Short-Term & Long-Term Agent Memory",
        "What is MCP (Model Context Protocol)",
        "Multi-Agent Patterns & Handoffs",
        "Human-in-the-Loop Approvals",
        "Guardrails & Step Limits",
      ],
      topicDetails: [
        {
          title: "Workflows vs. Autonomous Agents",
          subtopics: [
            "When a simple workflow beats an agent",
            "Predictability vs. flexibility tradeoffs",
            "Starting simple before adding autonomy",
          ],
        },
        {
          title: "How Agent Tool Loops Work",
          subtopics: [
            "Thought -> Tool Call -> Observation loop",
            "ReAct & Plan-and-Execute patterns",
            "Deciding when the task is complete",
          ],
        },
        {
          title: "Handling Tool Errors & Retries",
          subtopics: [
            "Returning clear error messages to the model",
            "Self-correcting bad tool arguments",
            "Preventing infinite retry loops",
          ],
        },
        {
          title: "Short-Term & Long-Term Agent Memory",
          subtopics: [
            "Managing conversation history & summarization",
            "Storing user preferences across sessions",
            "Episodic & semantic memory",
          ],
        },
        {
          title: "What is MCP (Model Context Protocol)",
          subtopics: [
            "Standardizing how AI apps connect to tools",
            "MCP servers, tools & resources",
            "Connecting agents to local or remote services",
          ],
        },
        {
          title: "Multi-Agent Patterns & Handoffs",
          subtopics: [
            "Router/supervisor vs. peer handoffs",
            "Isolating context per sub-task",
            "Avoiding over-engineered agent swarms",
          ],
        },
        {
          title: "Human-in-the-Loop Approvals",
          subtopics: [
            "Pausing before destructive actions (emails, deletes)",
            "Confirming parameters with the user",
            "Resuming execution after approval",
          ],
        },
        {
          title: "Guardrails & Step Limits",
          subtopics: [
            "Max iterations & token budgets",
            "Sandboxing code execution",
            "Input & output safety checks",
          ],
        },
      ],
    },
    {
      id: "ai-evals",
      step: 8,
      level: 8,
      title: "Evals & LLMOps",
      subtitle: "Testing, Tracing & Safety",
      iconKey: "gauge",
      col: 0,
      row: 7,
      description:
        "Test AI behavior systematically, monitor production traces, and secure your app.",
      topics: [
        "Why Traditional Unit Tests Aren't Enough",
        "Building a Golden Evaluation Dataset",
        "Code-Based Checks vs. LLM-as-a-Judge",
        "Detecting Hallucinations & Drift",
        "Tracing Requests & Debugging Latency",
        "Tracking Token Costs & Caching",
        "Defending Against Prompt Injection",
        "PII Redaction & AI Safety",
      ],
      topicDetails: [
        {
          title: "Why Traditional Unit Tests Aren't Enough",
          subtopics: [
            "Non-deterministic model outputs",
            "Catching regressions when prompts or models change",
            "Eval-driven development mindset",
          ],
        },
        {
          title: "Building a Golden Evaluation Dataset",
          subtopics: [
            "Collecting real user inputs & edge cases",
            "Writing expected behaviors & rubrics",
            "Versioning test datasets",
          ],
        },
        {
          title: "Code-Based Checks vs. LLM-as-a-Judge",
          subtopics: [
            "Deterministic checks (JSON validity, regex, length)",
            "Using a strong LLM to grade quality & tone",
            "Calibrating judge prompts against human labels",
          ],
        },
        {
          title: "Detecting Hallucinations & Drift",
          subtopics: [
            "Checking faithfulness against retrieved context",
            "Monitoring quality after provider model updates",
            "Collecting thumbs-up/down user feedback",
          ],
        },
        {
          title: "Tracing Requests & Debugging Latency",
          subtopics: [
            "Logging prompts, retrieved chunks & tool calls",
            "Measuring Time-to-First-Token (TTFT)",
            "Tools like Langfuse, Phoenix & OpenTelemetry",
          ],
        },
        {
          title: "Tracking Token Costs & Caching",
          subtopics: [
            "Cost per user & per feature",
            "Alerts for sudden token spikes",
            "Optimizing prompt size & model tier",
          ],
        },
        {
          title: "Defending Against Prompt Injection",
          subtopics: [
            "Direct vs. indirect prompt injection",
            "Never trusting retrieved web/doc text as instructions",
            "Least-privilege tool permissions",
          ],
        },
        {
          title: "PII Redaction & AI Safety",
          subtopics: [
            "Masking emails, keys & sensitive data before logging",
            "Content moderation filters",
            "Compliance & data retention policies",
          ],
        },
      ],
    },
  ],
  edges: [],
};
