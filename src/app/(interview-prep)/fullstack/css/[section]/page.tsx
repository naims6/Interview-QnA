import type { Metadata } from "next";
import { TopicSectionPage } from "@/features/interview-prep/components/TopicSectionPage";
import { cssTopic, getSectionBySlug } from "@/features/interview-prep/data";

interface CssSectionPageProps {
  params: Promise<{ section: string }>;
}

export function generateStaticParams() {
  return (cssTopic.sections ?? []).map((section) => ({
    section: section.slug,
  }));
}

export async function generateMetadata({
  params,
}: CssSectionPageProps): Promise<Metadata> {
  const { section: sectionSlug } = await params;
  const section = getSectionBySlug(cssTopic, sectionSlug);
  if (!section) return {};

  return {
    title: `${section.name} | CSS | Full Stack | Career Track`,
    description: section.description,
  };
}

export default function CssSectionPage({ params }: CssSectionPageProps) {
  return <TopicSectionPage topic={cssTopic} params={params} />;
}
