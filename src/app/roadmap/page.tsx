import type { Metadata } from "next";
import { RoadmapHub } from "@/features/roadmap/components/RoadmapHub";

export const metadata: Metadata = {
  title: "Career Roadmaps | Career Track",
  description:
    "Explore interactive career roadmaps for Full Stack, AI Engineer, and DevOps, and track your learned technologies.",
};

export default function RoadmapPage() {
  return <RoadmapHub />;
}
