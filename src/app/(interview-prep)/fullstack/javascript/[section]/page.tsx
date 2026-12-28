import type { Metadata } from "next";
import { TopicSectionPage } from "@/features/interview-prep/components/TopicSectionPage";
import { getSectionBySlug, javascriptTopic } from "@/features/interview-prep/data";

interface JavaScriptSectionPageProps {
  params: Promise<{ section: string }>;
}

export function generateStaticParams() {
  return (javascriptTopic.sections ?? []).map((section) => ({
    section: section.slug,
  }));
}

export async function generateMetadata({
  params,
}: JavaScriptSectionPageProps): Promise<Metadata> {
  const { section: sectionSlug } = await params;
  const section = getSectionBySlug(javascriptTopic, sectionSlug);
  if (!section) return {};

  return {
    title: `${section.name} | JavaScript | Full Stack | Career Track`,
    description: section.description,
  };
}

export default function JavaScriptSectionPage({
  params,
}: JavaScriptSectionPageProps) {
  return <TopicSectionPage topic={javascriptTopic} params={params} />;
}
