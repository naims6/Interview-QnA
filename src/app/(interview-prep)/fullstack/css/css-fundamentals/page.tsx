import type { Metadata } from "next";
import { TechQnAPage } from "@/features/interview-prep/components/TechQnAPage";
import { cssTopic, getSectionBySlug } from "@/features/interview-prep/data";

const section = getSectionBySlug(cssTopic, "css-fundamentals")!;

export const metadata: Metadata = {
  title: `${section.name} | CSS | Full Stack | Career Track`,
  description: section.description,
};

export default function CssFundamentalsPage() {
  return (
    <TechQnAPage
      title={`Section 1: ${section.name}`}
      breadcrumbLabel={section.name}
      parents={[
        { label: "Full Stack", href: "/fullstack" },
        { label: "CSS", href: "/fullstack/css" },
      ]}
      description={section.description}
      questions={section.questions}
    />
  );
}
