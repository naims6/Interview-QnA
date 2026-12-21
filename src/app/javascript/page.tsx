import type { Metadata } from "next";
import { TechQnAPage } from "@/components/TechQnAPage";
import { getTopicBySlug } from "@/data/questions";

export const metadata: Metadata = {
  title: "JavaScript | Interview QnA",
  description: "JavaScript interview preparation questions and answers.",
};

export default function JavaScriptPage() {
  const topic = getTopicBySlug("javascript")!;
  return <TechQnAPage topic={topic} />;
}
