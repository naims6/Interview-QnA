import type { Metadata } from "next";
import { TechQnAPage } from "@/components/TechQnAPage";
import { getTopicBySlug } from "@/data/questions";

export const metadata: Metadata = {
  title: "CSS | Interview QnA",
  description: "CSS interview preparation questions and answers.",
};

export default function CssPage() {
  const topic = getTopicBySlug("css")!;
  return <TechQnAPage topic={topic} />;
}
