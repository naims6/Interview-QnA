import type { Metadata } from "next";
import { TechQnAPage } from "@/components/TechQnAPage";
import { dockerTopic } from "@/data";

export const metadata: Metadata = {
  title: "Docker | DevOps | Interview QnA",
  description: dockerTopic.description,
};

export default function DevOpsDockerPage() {
  return (
    <TechQnAPage
      title={`${dockerTopic.name} Interview Q&A`}
      breadcrumbLabel={dockerTopic.name}
      parents={[{ label: "DevOps", href: "/devops" }]}
      description={dockerTopic.description}
      questions={dockerTopic.questions ?? []}
    />
  );
}
