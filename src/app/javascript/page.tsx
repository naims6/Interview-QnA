import type { Metadata } from "next";
import { TechQnAPage } from "@/components/TechQnAPage";
import { javascriptTopic } from "@/data";

export const metadata: Metadata = {
  title: "JavaScript | Interview QnA",
  description: "JavaScript interview preparation questions and answers.",
};

export default function JavaScriptPage() {
  return (
    <TechQnAPage
      title={`${javascriptTopic.name} Interview Q&A`}
      breadcrumbLabel={javascriptTopic.name}
      description={javascriptTopic.description}
      questions={javascriptTopic.questions ?? []}
    />
  );
}
