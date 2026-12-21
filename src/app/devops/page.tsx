import type { Metadata } from "next";
import { CareerOverviewPage } from "@/components/CareerOverviewPage";
import { getTrackById } from "@/data";

const track = getTrackById("devops");

export const metadata: Metadata = {
  title: `${track.label} | Interview QnA`,
  description: track.description,
};

export default function DevOpsPage() {
  return <CareerOverviewPage track={track} />;
}
