import type { Metadata } from "next";
import { TechQnAPage } from "@/features/interview-prep/components/TechQnAPage";
import {
  cssTopic,
  getSectionBySlug,
  getSectionQuestionOffset,
} from "@/features/interview-prep/data";

const section = getSectionBySlug(cssTopic, "layout-and-positioning")!;
const startNumber = getSectionQuestionOffset(cssTopic, section.slug) + 1;

export const metadata: Metadata = {
  title: `${section.name} | CSS | Full Stack | Career Track`,
  description: section.description,
};

export default function CssLayoutAndPositioningPage() {
  return (
    <TechQnAPage
      title={`Section 2: ${section.name}`}
      breadcrumbLabel={section.name}
      parents={[
        { label: "Full Stack", href: "/fullstack" },
        { label: "CSS", href: "/fullstack/css" },
      ]}
      description={section.description}
      questions={section.questions}
      startNumber={startNumber}
    />
  );
}
