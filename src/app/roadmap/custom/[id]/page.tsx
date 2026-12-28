import { Suspense } from "react";
import type { Metadata } from "next";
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
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
          Loading roadmap...
        </div>
      }
    >
      <CustomRoadmapContent params={params} />
    </Suspense>
  );
}
