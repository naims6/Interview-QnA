import type { Metadata } from "next";
import { TechQnAPage } from "@/components/TechQnAPage";
import { getTopicBySlug } from "@/data/questions";

export const metadata: Metadata = {
  title: "HTML | Interview QnA",
  description: "HTML interview preparation questions and answers.",
};

export default function HtmlPage() {
  const topic = getTopicBySlug("html")!;
  return <TechQnAPage topic={topic} />;
}
