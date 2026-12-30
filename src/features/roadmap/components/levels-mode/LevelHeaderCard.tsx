"use client";

import { Check, Lock } from "lucide-react";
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
  isLocked?: boolean;
  hasLaterProgress?: boolean;
  lockReason?: string | null;
  onToggleLevelComplete: () => void;
}

export function LevelHeaderCard({
  level,
  totalLevels,
  progress,
  progressIndicatorClass,
  isLocked = false,
  hasLaterProgress = false,
  lockReason = null,
  onToggleLevelComplete,
}: LevelHeaderCardProps) {
  const preventUnmark = progress.isComplete && hasLaterProgress;
  const buttonDisabled = isLocked || preventUnmark;
  const buttonTitle = isLocked
    ? lockReason ?? "Complete previous level to unlock"
    : preventUnmark
      ? "Clear progress on later levels first"
      : undefined;

  return (
    <div className="rounded-2xl border border-border bg-card p-4 shadow-xs sm:p-6">
      <div className="flex flex-col gap-3.5 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Level {level.level} of {totalLevels}
            </span>
            {isLocked && (
              <span className="inline-flex items-center gap-1 rounded-full border border-border bg-muted/60 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                <Lock className="h-3 w-3" aria-hidden="true" />
                {lockReason ?? "Preview only"}
              </span>
            )}
          </div>
          <h1 className="text-lg font-semibold tracking-tight text-foreground sm:text-2xl">
            {level.title}
          </h1>
        </div>

        <Button
          type="button"
          size="sm"
          variant={progress.isComplete ? "outline" : "default"}
          disabled={buttonDisabled}
          title={buttonTitle}
          onClick={onToggleLevelComplete}
          className={cn(
            "w-full shrink-0 cursor-pointer disabled:cursor-not-allowed sm:w-auto",
            progress.isComplete &&
              "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
          )}
        >
          {isLocked ? (
            <Lock className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Check className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
          )}
          {isLocked
            ? "Locked"
            : progress.isComplete
              ? "Completed"
              : "Mark Level Complete"}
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
