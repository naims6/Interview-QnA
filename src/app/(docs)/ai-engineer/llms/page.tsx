import type { Metadata } from "next";
import { TechQnAPage } from "@/components/TechQnAPage";
import { llmsTopic } from "@/data";

export const metadata: Metadata = {
  title: "LLMs | AI Engineer | Interview QnA",
  description: llmsTopic.description,
};

export default function AiEngineerLlmsPage() {
  return (
    <TechQnAPage
      title={`${llmsTopic.name} Interview Q&A`}
      breadcrumbLabel={llmsTopic.name}
      parents={[{ label: "AI Engineer", href: "/ai-engineer" }]}
      description={llmsTopic.description}
      questions={llmsTopic.questions ?? []}
    />
  );
}
