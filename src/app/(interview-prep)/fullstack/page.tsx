import type { Metadata } from "next";
import { CareerOverviewPage } from "@/features/interview-prep/components/CareerOverviewPage";
import { getTrackById } from "@/features/interview-prep/data";

const track = getTrackById("fullstack");

export const metadata: Metadata = {
  title: `${track.label} | Career Track`,
  description: track.description,
};

export default function FullStackPage() {
  return <CareerOverviewPage track={track} />;
}
