import type { Metadata } from "next";
import { TechQnAPage } from "@/components/TechQnAPage";
import { cssTopic, getSectionBySlug } from "@/data";

const section = getSectionBySlug(cssTopic, "advanced-css")!;

export const metadata: Metadata = {
  title: `${section.name} | CSS | Full Stack | Interview QnA`,
  description: section.description,
};

export default function AdvancedCssPage() {
  return (
    <TechQnAPage
      title={`Section 3: ${section.name}`}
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
