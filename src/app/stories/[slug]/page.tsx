import { Suspense } from "react";
import { notFound } from "next/navigation";
import { StoryReader } from "@/features/stories/components/StoryReader";
import { getStoryBySlug, TECH_STORIES } from "@/features/stories/data/seed";

export function generateStaticParams() {
  return TECH_STORIES.map((story) => ({ slug: story.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);
  if (!story) {
    return { title: "Story Not Found | Career Track" };
  }
  return {
    title: `${story.name} — Story Behind Tech | Career Track`,
    description: `The story behind ${story.name} (${story.year}).`,
  };
}

async function StoryContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const story = getStoryBySlug(slug);

  if (!story) {
    notFound();
  }

  return <StoryReader story={story} />;
}

export default function StoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
          Loading story...
        </div>
      }
    >
      <StoryContent params={params} />
    </Suspense>
  );
}
