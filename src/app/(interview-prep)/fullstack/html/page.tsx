import type { Metadata } from "next";
import { TechOverviewPage } from "@/features/interview-prep/components/TechOverviewPage";
import { htmlTopic } from "@/features/interview-prep/data";

export const metadata: Metadata = {
  title: "HTML | Full Stack | Career Track",
  description: htmlTopic.description,
};

export default function FullStackHtmlPage() {
  return <TechOverviewPage topic={htmlTopic} />;
}
