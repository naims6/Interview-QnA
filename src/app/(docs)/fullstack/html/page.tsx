import type { Metadata } from "next";
import { TechQnAPage } from "@/components/TechQnAPage";
import { htmlTopic } from "@/data";

export const metadata: Metadata = {
  title: "HTML | Full Stack | Interview QnA",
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
