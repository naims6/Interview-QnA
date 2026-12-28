import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoadmapWorkspace } from "@/features/roadmap/components/RoadmapWorkspace";
import {
  ROADMAP_TRACKS,
  getRoadmapTrack,
  isValidRoadmapTrackId,
} from "@/features/roadmap/data";

interface RoadmapTrackPageProps {
  params: Promise<{ track: string }>;
}

export function generateStaticParams() {
  return ROADMAP_TRACKS.map((track) => ({ track: track.id }));
}

export async function generateMetadata({
  params,
}: RoadmapTrackPageProps): Promise<Metadata> {
  const { track } = await params;
  if (!isValidRoadmapTrackId(track)) {
    return { title: "Roadmap Not Found | Career Track" };
  }
  const roadmap = getRoadmapTrack(track);
  return {
    title: `${roadmap.title} Roadmap | Career Track`,
    description: `${roadmap.title} step-by-step learning roadmap.`,
  };
}

async function RoadmapTrackContent({ params }: RoadmapTrackPageProps) {
  const { track } = await params;
  if (!isValidRoadmapTrackId(track)) {
    notFound();
  }
  return <RoadmapWorkspace trackId={track} />;
}

export default function RoadmapTrackPage({ params }: RoadmapTrackPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
          Loading roadmap...
        </div>
      }
    >
      <RoadmapTrackContent params={params} />
    </Suspense>
  );
}
