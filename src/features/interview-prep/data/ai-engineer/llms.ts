import { TechTopic } from "../types";

export const llmsTopic: TechTopic = {
  slug: "llms",
  name: "LLMs",
  track: "ai-engineer",
  aliases: ["llm", "llms", "rag", "ai"],
  description:
    "Core AI Engineer interview questions covering Large Language Models and Retrieval-Augmented Generation.",
  questions: [
    {
      id: "what-is-rag",
      question:
        "Q1. What is RAG (Retrieval-Augmented Generation), and why is it used?",
      blocks: [
        {
          type: "paragraph",
          text: "Retrieval-Augmented Generation (RAG) is an architecture that enhances a Large Language Model (LLM) by retrieving relevant external documents at query time and injecting them into the model's prompt context before generating an answer.",
        },
        {
          type: "bullets",
          items: [
            "Up-to-date knowledge: Allows the model to answer questions using recent or private data without retraining.",
            "Reduced hallucinations: Grounds responses in retrieved source documents rather than relying solely on parametric memory.",
            "Source attribution: Enables citing the exact documents used to produce an answer.",
          ],
        },
      ],
    },
  ],
};
