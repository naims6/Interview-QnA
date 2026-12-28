import type { Metadata } from "next";
import { TopicSectionPage } from "@/features/interview-prep/components/TopicSectionPage";
import { getSectionBySlug, htmlTopic } from "@/features/interview-prep/data";

interface HtmlSectionPageProps {
  params: Promise<{ section: string }>;
}

export function generateStaticParams() {
  return (htmlTopic.sections ?? []).map((section) => ({
    section: section.slug,
  }));
}

export async function generateMetadata({
  params,
}: HtmlSectionPageProps): Promise<Metadata> {
  const { section: sectionSlug } = await params;
  const section = getSectionBySlug(htmlTopic, sectionSlug);
  if (!section) return {};

  return {
    title: `${section.name} | HTML | Full Stack | Career Track`,
    description: section.description,
  };
}

export default function HtmlSectionPage({ params }: HtmlSectionPageProps) {
  return <TopicSectionPage topic={htmlTopic} params={params} />;
}
