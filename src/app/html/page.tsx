import type { Metadata } from "next";
import { TechQnAPage } from "@/components/TechQnAPage";
import { htmlTopic } from "@/data";

export const metadata: Metadata = {
  title: "HTML | Interview QnA",
  description: "HTML interview preparation questions and answers.",
};

export default function HtmlPage() {
  return (
    <TechQnAPage
      title={`${htmlTopic.name} Interview Q&A`}
      breadcrumbLabel={htmlTopic.name}
      description={htmlTopic.description}
      questions={htmlTopic.questions ?? []}
    />
  );
}
