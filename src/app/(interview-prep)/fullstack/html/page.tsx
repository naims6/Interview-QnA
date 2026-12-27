import type { Metadata } from "next";
import { TechQnAPage } from "@/features/interview-prep/components/TechQnAPage";
import { htmlTopic } from "@/features/interview-prep/data";

export const metadata: Metadata = {
  title: "HTML | Full Stack | Career Track",
  description: htmlTopic.description,
};

export default function FullStackHtmlPage() {
  return (
    <TechQnAPage
      title={`${htmlTopic.name} Interview Q&A`}
      breadcrumbLabel={htmlTopic.name}
      parents={[{ label: "Full Stack", href: "/fullstack" }]}
      description={htmlTopic.description}
      questions={htmlTopic.questions ?? []}
    />
  );
}
