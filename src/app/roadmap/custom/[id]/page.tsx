import { Suspense } from "react";
import type { Metadata } from "next";
import { LogoLoader } from "@/components/LogoLoader";
import { RoadmapWorkspace } from "@/features/roadmap/components/RoadmapWorkspace";

interface CustomRoadmapPageProps {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: "Custom Roadmap | Career Track",
  description: "Build and track your custom learning roadmap.",
};

async function CustomRoadmapContent({ params }: CustomRoadmapPageProps) {
  const { id } = await params;
  return <RoadmapWorkspace customTrackId={id} />;
}

export default function CustomRoadmapPage({ params }: CustomRoadmapPageProps) {
  return (
    <Suspense fallback={<LogoLoader fullScreen />}>
      <CustomRoadmapContent params={params} />
    </Suspense>
  );
}
