"use client";

import { CheckCircle2 } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { RoadmapLevel } from "@/features/roadmap/data/types";
import { cn } from "@/lib/utils";

export interface LevelProgressSummary {
  completedTopics: number;
  totalTopics: number;
  completedNodes: number;
  totalNodes: number;
  percentage: number;
  isComplete: boolean;
}

interface LevelSidebarNavProps {
  levels: RoadmapLevel[];
  activeLevel: number;
  getLevelProgress: (levelNumber: number) => LevelProgressSummary;
  onSelectLevel: (levelNumber: number) => void;
}

export function LevelSidebarNav({
  levels,
  activeLevel,
  getLevelProgress,
  onSelectLevel,
}: LevelSidebarNavProps) {
  const currentLevel =
    levels.find((lvl) => lvl.level === activeLevel) ?? levels[0];
  const currentProgress = currentLevel
    ? getLevelProgress(currentLevel.level)
    : null;

  return (
    <aside aria-label="Roadmap levels" className="w-full shrink-0 lg:w-72">
      {/* Mobile / tablet level dropdown */}
      <div className="lg:hidden">
        <Select
          value={String(activeLevel)}
          onValueChange={(value) => onSelectLevel(Number(value))}
        >
          <SelectTrigger
            aria-label="Select roadmap level"
            className="h-11 w-full cursor-pointer rounded-xl border-border bg-card px-3.5 text-sm shadow-xs dark:bg-card dark:hover:bg-accent/40"
          >
            <SelectValue>
              {currentLevel && currentProgress && (
                <div className="flex w-full items-center justify-between gap-2.5 pr-1">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold tabular-nums",
                        currentProgress.isComplete
                          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : "bg-foreground text-background"
                      )}
                    >
                      {currentProgress.isComplete ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        currentLevel.level
                      )}
                    </span>
                    <span className="truncate font-medium text-foreground">
                      Level {currentLevel.level}: {currentLevel.title}
                    </span>
                  </div>
                  <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
                    {currentProgress.completedTopics}/
                    {currentProgress.totalTopics}
                  </span>
                </div>
              )}
            </SelectValue>
          </SelectTrigger>

          <SelectContent
            position="popper"
            className="w-[var(--radix-select-trigger-width)] rounded-xl border-border bg-popover p-1.5 text-popover-foreground shadow-lg"
          >
            {levels.map((lvl) => {
              const progress = getLevelProgress(lvl.level);
              return (
                <SelectItem
                  key={lvl.level}
                  value={String(lvl.level)}
                  className="cursor-pointer rounded-lg py-2.5 pr-8 pl-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={cn(
                        "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-xs font-semibold tabular-nums",
                        progress.isComplete
                          ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {progress.isComplete ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        lvl.level
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-foreground">
                        Level {lvl.level}: {lvl.title}
                      </div>
                      <div className="text-[11px] tabular-nums text-muted-foreground">
                        {progress.completedTopics}/{progress.totalTopics} topics
                        learned
                      </div>
                    </div>
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
      </div>

      {/* Desktop vertical stepper */}
      <div className="hidden space-y-1.5 rounded-2xl border border-border bg-card/70 p-2.5 lg:sticky lg:top-4 lg:block">
        <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
          Levels
        </div>
        {levels.map((lvl) => {
          const active = lvl.level === activeLevel;
          const progress = getLevelProgress(lvl.level);
          return (
            <button
              key={lvl.level}
              type="button"
              onClick={() => onSelectLevel(lvl.level)}
              className={cn(
                "group flex w-full cursor-pointer items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-all",
                active
                  ? "border-foreground/15 bg-background shadow-xs"
                  : "border-transparent hover:border-border/80 hover:bg-background/60"
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition-colors",
                  progress.isComplete
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : active
                      ? "bg-foreground text-background"
                      : "bg-muted text-muted-foreground group-hover:text-foreground"
                )}
              >
                {progress.isComplete ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  lvl.level
                )}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    Level {lvl.level}
                  </span>
                  <span
                    className={cn(
                      "text-[11px] tabular-nums",
                      progress.isComplete
                        ? "font-medium text-emerald-600 dark:text-emerald-400"
                        : "text-muted-foreground"
                    )}
                  >
                    {progress.completedTopics}/{progress.totalTopics}
                  </span>
                </div>
                <p
                  className={cn(
                    "mt-0.5 line-clamp-1 text-sm font-semibold",
                    active ? "text-foreground" : "text-foreground/85"
                  )}
                >
                  {lvl.title}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </aside>
  );
}
