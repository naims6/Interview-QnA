import type { Metadata } from "next";
import { TechOverviewPage } from "@/components/TechOverviewPage";
import { cssTopic } from "@/data";

export const metadata: Metadata = {
  title: "CSS | Full Stack | Interview QnA",
  description: cssTopic.description,
};

export default function FullStackCssPage() {
  return <TechOverviewPage topic={cssTopic} />;
}
