import type { Metadata } from "next";
import { TechOverviewPage } from "@/features/interview-prep/components/TechOverviewPage";
import { cssTopic } from "@/features/interview-prep/data";

export const metadata: Metadata = {
  title: "CSS | Full Stack | Career Track",
  description: cssTopic.description,
};

export default function FullStackCssPage() {
  return <TechOverviewPage topic={cssTopic} />;
}
