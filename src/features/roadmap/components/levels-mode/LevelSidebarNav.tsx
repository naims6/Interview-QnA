"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Check, CheckCircle2, Lock, Pencil, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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
  isLevelLocked?: (levelNumber: number) => boolean;
  onSelectLevel: (levelNumber: number) => void;
  isEditMode?: boolean;
  onAddLevel?: () => void;
  onUpdateLevel?: (
    levelNumber: number,
    patch: { title?: string; summary?: string }
  ) => void;
  onDeleteLevel?: (levelNumber: number) => void;
  onReorderLevel?: (levelNumber: number, direction: "up" | "down") => void;
}

export function LevelSidebarNav({
  levels,
  activeLevel,
  getLevelProgress,
  isLevelLocked,
  onSelectLevel,
  isEditMode = false,
  onAddLevel,
  onUpdateLevel,
  onDeleteLevel,
  onReorderLevel,
}: LevelSidebarNavProps) {
  const [renamingLevel, setRenamingLevel] = useState<number | null>(null);
  const [renameDraft, setRenameDraft] = useState("");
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
                          ? "bg-success/15 text-success"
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
              const locked = !isEditMode && Boolean(isLevelLocked?.(lvl.level));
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
                          ? "bg-success/15 text-success"
                          : locked
                            ? "bg-muted/70 text-muted-foreground/70"
                            : "bg-muted text-muted-foreground"
                      )}
                    >
                      {progress.isComplete ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : locked ? (
                        <Lock className="h-3 w-3" />
                      ) : (
                        lvl.level
                      )}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-sm font-medium text-foreground">
                        Level {lvl.level}: {lvl.title}
                      </div>
                      <div className="text-[11px] tabular-nums text-muted-foreground">
                        {locked
                          ? "View only · Complete previous level to mark"
                          : `${progress.completedTopics}/${progress.totalTopics} topics learned`}
                      </div>
                    </div>
                  </div>
                </SelectItem>
              );
            })}
          </SelectContent>
        </Select>
        {isEditMode && onAddLevel && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onAddLevel}
            className="mt-2 w-full"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Level
          </Button>
        )}
      </div>

      {/* Desktop vertical stepper */}
      <div className="hidden space-y-1.5 rounded-2xl border border-border bg-card/70 p-2.5 lg:sticky lg:top-4 lg:block">
        <div className="flex items-center justify-between px-2.5 py-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            Levels
          </span>
          {isEditMode && onAddLevel && (
            <Button
              type="button"
              variant="ghost"
              size="xs"
              onClick={onAddLevel}
            >
              <Plus className="h-3 w-3" />
              Add
            </Button>
          )}
        </div>
        {levels.map((lvl, index) => {
          const active = lvl.level === activeLevel;
          const progress = getLevelProgress(lvl.level);
          const locked = !isEditMode && Boolean(isLevelLocked?.(lvl.level));
          const isRenaming = renamingLevel === lvl.level;

          const commitRename = () => {
            const trimmed = renameDraft.trim();
            if (trimmed && onUpdateLevel) {
              onUpdateLevel(lvl.level, { title: trimmed });
            }
            setRenamingLevel(null);
          };

          const levelSummaryContent = (
            <>
              <span
                className={cn(
                  "mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-xs font-semibold tabular-nums transition-colors",
                  !isEditMode && progress.isComplete
                    ? "bg-success/15 text-success"
                    : locked
                      ? active
                        ? "bg-muted text-foreground"
                        : "bg-muted/70 text-muted-foreground/70"
                      : active
                        ? "bg-foreground text-background"
                        : "bg-muted text-muted-foreground group-hover:text-foreground"
                )}
              >
                {!isEditMode && progress.isComplete ? (
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                ) : locked ? (
                  <Lock className="h-3 w-3" aria-hidden="true" />
                ) : (
                  lvl.level
                )}
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium text-muted-foreground">
                    Level {lvl.level}
                  </span>
                  {!isEditMode && (
                    <span
                      className={cn(
                        "text-[11px] tabular-nums",
                        progress.isComplete
                          ? "font-medium text-success"
                          : "text-muted-foreground"
                      )}
                    >
                      {progress.completedTopics}/{progress.totalTopics}
                    </span>
                  )}
                </div>
                {isRenaming ? (
                  <div
                    className="mt-1 flex items-center gap-1"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Input
                      value={renameDraft}
                      onChange={(e) => setRenameDraft(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          commitRename();
                        } else if (e.key === "Escape") {
                          setRenamingLevel(null);
                        }
                      }}
                      onBlur={commitRename}
                      className="h-7 px-2 text-xs font-semibold"
                      autoFocus
                    />
                    <Button
                      type="button"
                      variant="default"
                      size="icon-xs"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        commitRename();
                      }}
                      aria-label="Save level name"
                      className="shrink-0"
                    >
                      <Check className="h-3 w-3" />
                    </Button>
                  </div>
                ) : (
                  <p
                    className={cn(
                      "mt-0.5 line-clamp-1 text-sm font-semibold",
                      active ? "text-foreground" : "text-foreground/85"
                    )}
                  >
                    {lvl.title}
                  </p>
                )}
              </div>
            </>
          );

          return (
            <div
              key={lvl.level}
              className={cn(
                "group relative flex w-full items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition-all",
                active
                  ? "border-foreground/15 bg-background shadow-xs"
                  : "border-transparent hover:border-border/80 hover:bg-background/60"
              )}
            >
              {isRenaming ? (
                <div className="flex min-w-0 flex-1 items-start gap-3 text-left">
                  {levelSummaryContent}
                </div>
              ) : (
                <Button
                  type="button"
                  variant="unstyled"
                  onClick={() => onSelectLevel(lvl.level)}
                  className="flex h-auto min-w-0 flex-1 items-start justify-start gap-3 whitespace-normal text-left"
                >
                  {levelSummaryContent}
                </Button>
              )}

              {isEditMode && !isRenaming && (
                <div className="flex shrink-0 items-center gap-0.5 opacity-0 transition-opacity group-hover:opacity-100">
                  {onUpdateLevel && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      title="Rename level"
                      aria-label={`Rename Level ${lvl.level}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setRenamingLevel(lvl.level);
                        setRenameDraft(lvl.title);
                      }}
                    >
                      <Pencil className="h-3 w-3" />
                    </Button>
                  )}
                  {onReorderLevel && (
                    <>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        title="Move up"
                        aria-label={`Move Level ${lvl.level} up`}
                        disabled={index === 0}
                        onClick={(e) => {
                          e.stopPropagation();
                          onReorderLevel(lvl.level, "up");
                        }}
                      >
                        <ArrowUp className="h-3 w-3" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        title="Move down"
                        aria-label={`Move Level ${lvl.level} down`}
                        disabled={index === levels.length - 1}
                        onClick={(e) => {
                          e.stopPropagation();
                          onReorderLevel(lvl.level, "down");
                        }}
                      >
                        <ArrowDown className="h-3 w-3" />
                      </Button>
                    </>
                  )}
                  {onDeleteLevel &&
                    levels.length > 1 &&
                    index === levels.length - 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        title="Delete last level"
                        aria-label={`Delete Level ${lvl.level}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteLevel(lvl.level);
                        }}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    )}
                </div>
              )}
            </div>
          );
        })}

        {isEditMode && onAddLevel && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onAddLevel}
            className="mt-1 w-full"
          >
            <Plus className="h-3.5 w-3.5" />
            Add Level
          </Button>
        )}
      </div>
    </aside>
  );
}
