import type { Metadata } from "next";
import { CareerOverviewPage } from "@/features/interview-prep/components/CareerOverviewPage";
import { getTrackById } from "@/features/interview-prep/data";

const track = getTrackById("ai-engineer");

export const metadata: Metadata = {
  title: `${track.label} | Career Track`,
  description: track.description,
};

export default function AiEngineerPage() {
  return <CareerOverviewPage track={track} />;
}
