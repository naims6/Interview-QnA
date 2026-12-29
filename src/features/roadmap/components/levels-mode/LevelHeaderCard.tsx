"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import type { RoadmapLevel } from "@/features/roadmap/data/types";
import { cn } from "@/lib/utils";
import type { LevelProgressSummary } from "./LevelSidebarNav";

interface LevelHeaderCardProps {
  level: RoadmapLevel;
  totalLevels: number;
  progress: LevelProgressSummary;
  progressIndicatorClass: string;
  onToggleLevelComplete: () => void;
}

export function LevelHeaderCard({
  level,
  totalLevels,
  progress,
  progressIndicatorClass,
  onToggleLevelComplete,
}: LevelHeaderCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-6">
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Level {level.level} of {totalLevels}
          </span>
          <h1 className="text-lg font-semibold tracking-tight text-foreground sm:text-2xl">
            {level.title}
          </h1>
        </div>

        <Button
          type="button"
          size="sm"
          variant={progress.isComplete ? "outline" : "default"}
          onClick={onToggleLevelComplete}
          className={cn(
            "w-full shrink-0 cursor-pointer sm:w-auto",
            progress.isComplete &&
              "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
          )}
        >
          <Check className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          {progress.isComplete ? "Completed" : "Mark Level Complete"}
        </Button>
      </div>

      <div className="mt-4 flex flex-col gap-2 border-t border-border/70 pt-3.5 sm:mt-5 sm:flex-row sm:items-center sm:justify-between sm:pt-4">
        <div className="flex flex-1 items-center gap-3">
          <Progress
            value={progress.percentage}
            className="h-1.5 flex-1"
            indicatorClassName={
              progress.isComplete ? "bg-emerald-500" : progressIndicatorClass
            }
          />
          <span className="text-xs font-semibold tabular-nums text-foreground">
            {progress.percentage}%
          </span>
        </div>
        <span className="text-xs tabular-nums text-muted-foreground">
          {progress.completedTopics}/{progress.totalTopics} topics ·{" "}
          {progress.completedNodes}/{progress.totalNodes} technologies
        </span>
      </div>
    </div>
  );
}
