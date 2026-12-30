"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CustomNodeInput } from "@/features/roadmap/context/CustomRoadmapsContext";
import {
  getDefaultStackSelections,
  getLevelLockState,
  getLevelProgress,
  getNodeLevel,
  getNodeLockState,
  getNodesForLevel,
  getTrackLevels,
  type RoadmapNode,
  type RoadmapTrack,
} from "@/features/roadmap/data";
import { TRACK_ACCENT_META } from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";
import { LevelHeaderCard } from "./LevelHeaderCard";
import { LevelSidebarNav } from "./LevelSidebarNav";
import { TechLearnCard } from "./TechLearnCard";

interface NodeProgressInfo {
  completed: number;
  total: number;
  isComplete: boolean;
}

interface RoadmapLevelViewProps {
  track: RoadmapTrack;
  activeLevel: number;
  onSelectLevel: (levelNumber: number) => void;
  getNodeProgress: (node: RoadmapNode) => NodeProgressInfo;
  isTopicLearned: (nodeId: string, topic: string) => boolean;
  onToggleTopic: (nodeId: string, topic: string) => void;
  onToggleNode: (node: RoadmapNode) => void;
  onSetLevelComplete?: (levelNumber: number, complete: boolean) => void;
  isEditMode?: boolean;
  selectedNodeId?: string | null;
  stackSelections?: Record<string, string>;
  onSelectStackOption?: (choiceGroupId: string, optionId: string) => void;
  onSelectNode?: (node: RoadmapNode) => void;
  onUpdateNode?: (nodeId: string, patch: Partial<CustomNodeInput>) => void;
  onDeleteNode?: (node: RoadmapNode) => void;
  onAddStepInLevel?: (levelNumber: number) => void;
  onAddLevel?: () => void;
  onUpdateLevel?: (
    levelNumber: number,
    patch: { title?: string; summary?: string }
  ) => void;
  onDeleteLevel?: (levelNumber: number) => void;
  onReorderLevel?: (levelNumber: number, direction: "up" | "down") => void;
}

export function RoadmapLevelView({
  track,
  activeLevel,
  onSelectLevel,
  getNodeProgress,
  isTopicLearned,
  onToggleTopic,
  onToggleNode,
  onSetLevelComplete,
  isEditMode = false,
  selectedNodeId = null,
  stackSelections,
  onSelectStackOption,
  onSelectNode,
  onUpdateNode,
  onDeleteNode,
  onAddStepInLevel,
  onAddLevel,
  onUpdateLevel,
  onDeleteLevel,
  onReorderLevel,
}: RoadmapLevelViewProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const levels = getTrackLevels(track);
  const accent = TRACK_ACCENT_META[track.accent];

  const currentLevel =
    levels.find((lvl) => lvl.level === activeLevel) ?? levels[0];

  if (!currentLevel) {
    return null;
  }

  const defaultStacks = getDefaultStackSelections(track);
  const resolvedStacks = { ...defaultStacks, ...stackSelections };
  const levelNodes = getNodesForLevel(track, currentLevel.level, resolvedStacks);
  const occupiedLevels = track.nodes.map((n) => getNodeLevel(n));
  const currentProgress = getLevelProgress(
    track,
    currentLevel.level,
    getNodeProgress,
    resolvedStacks
  );
  const currentLevelLock = isEditMode
    ? { isLocked: false, hasLaterProgress: false, lockReason: null }
    : getLevelLockState(
        track,
        currentLevel.level,
        getNodeProgress,
        resolvedStacks
      );

  const currentIdx = levels.findIndex((l) => l.level === currentLevel.level);
  const prevLevel = currentIdx > 0 ? levels[currentIdx - 1] : null;
  const nextLevel =
    currentIdx >= 0 && currentIdx < levels.length - 1
      ? levels[currentIdx + 1]
      : null;

  const handleSelectLevel = (levelNumber: number) => {
    onSelectLevel(levelNumber);
    scrollContainerRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleToggleLevelComplete = () => {
    if (currentLevelLock.isLocked) return;
    const allComplete = currentProgress.isComplete;
    if (allComplete && currentLevelLock.hasLaterProgress) return;
    if (onSetLevelComplete) {
      onSetLevelComplete(currentLevel.level, !allComplete);
      return;
    }
    for (const node of levelNodes) {
      const nodeDone = getNodeProgress(node).isComplete;
      if (allComplete && nodeDone) {
        onToggleNode(node);
      } else if (!allComplete && !nodeDone) {
        onToggleNode(node);
      }
    }
  };

  return (
    <div
      ref={scrollContainerRef}
      className="h-full overflow-y-auto px-4 py-4 sm:px-6 sm:py-6"
    >
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 sm:gap-6 lg:flex-row lg:items-start">
        <LevelSidebarNav
          levels={levels}
          activeLevel={currentLevel.level}
          getLevelProgress={(lvlNum) =>
            getLevelProgress(track, lvlNum, getNodeProgress, resolvedStacks)
          }
          isLevelLocked={(lvlNum) =>
            getLevelLockState(track, lvlNum, getNodeProgress, resolvedStacks)
              .isLocked
          }
          onSelectLevel={handleSelectLevel}
          isEditMode={isEditMode}
          onAddLevel={onAddLevel}
          onUpdateLevel={onUpdateLevel}
          onDeleteLevel={onDeleteLevel}
          onReorderLevel={onReorderLevel}
        />

        <div className="min-w-0 flex-1 space-y-5">
          <LevelHeaderCard
            level={currentLevel}
            totalLevels={levels.length}
            progress={currentProgress}
            progressIndicatorClass={accent.progressClass}
            isLocked={currentLevelLock.isLocked}
            hasLaterProgress={currentLevelLock.hasLaterProgress}
            lockReason={currentLevelLock.lockReason}
            onToggleLevelComplete={handleToggleLevelComplete}
          />

          {!isEditMode &&
            track.stackChoices &&
            track.stackChoices.length > 0 &&
            onSelectStackOption && (
              <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-card/70 px-4 py-3">
                {track.stackChoices.map((group) => {
                  const activeOption =
                    resolvedStacks[group.id] ?? group.defaultOptionId;
                  return (
                    <div
                      key={group.id}
                      className="flex flex-wrap items-center gap-2"
                    >
                      <span className="text-xs font-medium text-muted-foreground">
                        {group.label}:
                      </span>
                      <div
                        role="group"
                        aria-label={`${group.label} stack choice`}
                        className="inline-flex items-center rounded-xl border border-border bg-muted/60 p-0.5"
                      >
                        {group.options.map((opt) => {
                          const isSelected = activeOption === opt.id;
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              onClick={() =>
                                onSelectStackOption(group.id, opt.id)
                              }
                              aria-pressed={isSelected}
                              className={cn(
                                "cursor-pointer rounded-lg px-2.5 py-1 text-xs font-medium transition-colors",
                                isSelected
                                  ? "bg-background text-foreground shadow-xs"
                                  : "text-muted-foreground hover:text-foreground"
                              )}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          <div className="space-y-4">
            {levelNodes.map((node) => {
              const p = getNodeProgress(node);
              const lockState = isEditMode
                ? { isLocked: false, hasLaterProgress: false, lockReason: null }
                : getNodeLockState(
                    track,
                    node,
                    getNodeProgress,
                    resolvedStacks
                  );
              return (
                <TechLearnCard
                  key={node.id}
                  node={node}
                  learnedCount={p.completed}
                  totalTopics={p.total}
                  isTopicLearned={isTopicLearned}
                  onToggleTopic={onToggleTopic}
                  onToggleNode={onToggleNode}
                  isEditMode={isEditMode}
                  isSelected={isEditMode && node.id === selectedNodeId}
                  isLocked={lockState.isLocked}
                  hasLaterProgress={lockState.hasLaterProgress}
                  lockReason={lockState.lockReason}
                  levels={levels}
                  occupiedLevels={occupiedLevels}
                  onSelectNode={onSelectNode}
                  onUpdateNode={onUpdateNode}
                  onDeleteNode={onDeleteNode}
                />
              );
            })}

            {isEditMode && onAddStepInLevel && levelNodes.length === 0 && (
              <button
                type="button"
                onClick={() => onAddStepInLevel(currentLevel.level)}
                className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-dashed border-border bg-card/50 py-5 text-sm font-medium text-muted-foreground transition-colors hover:border-foreground/40 hover:bg-card hover:text-foreground"
              >
                <Plus className="h-4 w-4" />
                Add Step to Level {currentLevel.level}
              </button>
            )}
          </div>

          {/* Prev / Next Level Pagination */}
          <div className="flex flex-col gap-3 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
            {prevLevel ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => handleSelectLevel(prevLevel.level)}
                className="cursor-pointer justify-start"
              >
                <ArrowLeft className="mr-2 h-4 w-4" aria-hidden="true" />
                Level {prevLevel.level}: {prevLevel.title}
              </Button>
            ) : (
              <div />
            )}

            {nextLevel && (
              <Button
                type="button"
                size="sm"
                onClick={() => handleSelectLevel(nextLevel.level)}
                className="cursor-pointer justify-end"
              >
                Next: Level {nextLevel.level} — {nextLevel.title}
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
