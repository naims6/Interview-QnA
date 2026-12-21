import type { Metadata } from "next";
import { CareerOverviewPage } from "@/components/CareerOverviewPage";
import { getTrackById } from "@/data";

const track = getTrackById("ai-engineer");

export const metadata: Metadata = {
  title: `${track.label} | Interview QnA`,
  description: track.description,
};

export default function AiEngineerPage() {
  return <CareerOverviewPage track={track} />;
}
