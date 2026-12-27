import type { ReactNode } from "react";
import { TrackShell } from "@/features/interview-prep/components/TrackShell";

export default function InterviewPrepLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return <TrackShell>{children}</TrackShell>;
}
