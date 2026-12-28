import { Suspense } from "react";
import { notFound } from "next/navigation";
import { TechQnAPage } from "@/features/interview-prep/components/TechQnAPage";
import {
  getSectionQuestionOffset,
  getTrackById,
  TechTopic,
} from "@/features/interview-prep/data";

interface TopicSectionPageProps {
  topic: TechTopic;
  params: Promise<{ section: string }>;
}

async function TopicSectionContent({ topic, params }: TopicSectionPageProps) {
  const { section: sectionSlug } = await params;
  const sections = topic.sections ?? [];
  const sectionIndex = sections.findIndex((s) => s.slug === sectionSlug);

  if (sectionIndex === -1) {
    notFound();
  }

  const section = sections[sectionIndex];
  const track = getTrackById(topic.track);
  const startNumber = getSectionQuestionOffset(topic, section.slug) + 1;

  return (
    <TechQnAPage
      title={`Section ${sectionIndex + 1}: ${section.name}`}
      breadcrumbLabel={section.name}
      parents={[
        { label: track.label, href: `/${track.id}` },
        { label: topic.name, href: `/${track.id}/${topic.slug}` },
      ]}
      description={section.description}
      questions={section.questions}
      startNumber={startNumber}
    />
  );
}

export function TopicSectionPage({ topic, params }: TopicSectionPageProps) {
  return (
    <Suspense
      fallback={
        <div className="py-12 text-sm text-muted-foreground">
          Loading section...
        </div>
      }
    >
      <TopicSectionContent topic={topic} params={params} />
    </Suspense>
  );
}
