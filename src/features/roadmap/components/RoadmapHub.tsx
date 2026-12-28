"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useRoadmapProgress } from "@/features/roadmap/context/RoadmapProgressContext";
import { ROADMAP_TRACKS, getTrackProgress } from "@/features/roadmap/data";
import { TRACK_ACCENT_META } from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";

export function RoadmapHub() {
  const { isNodeLearned } = useRoadmapProgress();

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <AppHeader sticky />

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-10 sm:px-6">
        <h1 className="mb-6 text-2xl font-bold tracking-tight sm:text-3xl">
          Roadmaps
        </h1>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {ROADMAP_TRACKS.map((track) => {
            const accent = TRACK_ACCENT_META[track.accent];
            const progress = getTrackProgress(track, isNodeLearned);

            return (
              <Link
                key={track.id}
                href={`/roadmap/${track.id}`}
                className="group block focus-visible:outline-none"
              >
                <Card className="h-full border-border transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-foreground/30 group-hover:shadow-sm group-focus-visible:ring-2 group-focus-visible:ring-ring">
                  <CardContent className="flex h-full flex-col justify-between gap-6 p-5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "h-2 w-2 rounded-full",
                            accent.dotClass
                          )}
                        />
                        <h2 className="text-base font-semibold tracking-tight">
                          {track.title}
                        </h2>
                      </div>
                      <ArrowRight
                        className="h-4 w-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-foreground"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="space-y-2">
                      <Progress
                        value={progress.percentage}
                        className="h-1.5"
                        indicatorClassName={accent.progressClass}
                      />
                      <div className="flex items-center justify-between text-xs tabular-nums text-muted-foreground">
                        <span>
                          {progress.completed} / {progress.total} learned
                        </span>
                        <span>{progress.percentage}%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </main>

      <Footer />
    </div>
  );
}
