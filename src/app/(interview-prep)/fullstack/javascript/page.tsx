import type { Metadata } from "next";
import { TechQnAPage } from "@/features/interview-prep/components/TechQnAPage";
import { javascriptTopic } from "@/features/interview-prep/data";

export const metadata: Metadata = {
  title: "JavaScript | Full Stack | Career Track",
  description: javascriptTopic.description,
};

export default function FullStackJavaScriptPage() {
  return (
    <TechQnAPage
      title={`${javascriptTopic.name} Interview Q&A`}
      breadcrumbLabel={javascriptTopic.name}
      parents={[{ label: "Full Stack", href: "/fullstack" }]}
      description={javascriptTopic.description}
      questions={javascriptTopic.questions ?? []}
    />
  );
}
