import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { RoadmapWorkspace } from "@/features/roadmap/components/RoadmapWorkspace";
import {
  ROADMAP_TRACKS,
  getRoadmapTrack,
  getTrackLevels,
  isValidRoadmapTrackId,
} from "@/features/roadmap/data";

interface RoadmapLevelPageProps {
  params: Promise<{ track: string; level: string }>;
}

export function generateStaticParams() {
  const params: { track: string; level: string }[] = [];
  for (const track of ROADMAP_TRACKS) {
    for (const lvl of getTrackLevels(track)) {
      params.push({ track: track.id, level: String(lvl.level) });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: RoadmapLevelPageProps): Promise<Metadata> {
  const { track, level } = await params;
  const levelNumber = Number(level);
  if (!isValidRoadmapTrackId(track) || !Number.isInteger(levelNumber)) {
    return { title: "Roadmap Level Not Found | Career Track" };
  }
  const roadmap = getRoadmapTrack(track);
  const levelMeta = getTrackLevels(roadmap).find(
    (l) => l.level === levelNumber
  );
  if (!levelMeta) {
    return { title: "Roadmap Level Not Found | Career Track" };
  }
  return {
    title: `${roadmap.title} · Level ${levelMeta.level}: ${levelMeta.title} | Career Track`,
    description: levelMeta.summary,
  };
}

async function RoadmapLevelContent({ params }: RoadmapLevelPageProps) {
  const { track, level } = await params;
  const levelNumber = Number(level);
  if (!isValidRoadmapTrackId(track) || !Number.isInteger(levelNumber)) {
    notFound();
  }
  const roadmap = getRoadmapTrack(track);
  const levelExists = getTrackLevels(roadmap).some(
    (l) => l.level === levelNumber
  );
  if (!levelExists) {
    notFound();
  }

  return (
    <RoadmapWorkspace
      trackId={track}
      initialMode="levels"
      initialLevel={levelNumber}
    />
  );
}

export default function RoadmapLevelPage({ params }: RoadmapLevelPageProps) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
          Loading roadmap level...
        </div>
      }
    >
      <RoadmapLevelContent params={params} />
    </Suspense>
  );
}
