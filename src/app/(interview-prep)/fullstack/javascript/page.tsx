import type { Metadata } from "next";
import { TechOverviewPage } from "@/features/interview-prep/components/TechOverviewPage";
import { javascriptTopic } from "@/features/interview-prep/data";

export const metadata: Metadata = {
  title: "JavaScript | Full Stack | Career Track",
  description: javascriptTopic.description,
};

export default function FullStackJavaScriptPage() {
  return <TechOverviewPage topic={javascriptTopic} />;
}
