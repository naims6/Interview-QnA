import type { Metadata } from "next";
import { InterviewTrackSelector } from "@/features/interview-prep/components/InterviewTrackSelector";

export const metadata: Metadata = {
  title: "Interview Questions | Career Track",
  description:
    "Choose your career track—Full Stack, DevOps, or AI Engineer—and prepare with structured interview questions and answers.",
};

export default function InterviewQuestionsPage() {
  return <InterviewTrackSelector />;
}
