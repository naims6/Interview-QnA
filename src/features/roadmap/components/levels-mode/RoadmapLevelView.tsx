"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  getLevelProgress,
  getNodesForLevel,
  getTrackLevels,
  type RoadmapNode,
  type RoadmapTrack,
} from "@/features/roadmap/data";
import { TRACK_ACCENT_META } from "@/features/roadmap/lib/node-theme";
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
  onEditNode?: (node: RoadmapNode) => void;
  onDeleteNode?: (node: RoadmapNode) => void;
}

export function RoadmapLevelView({
  track,
  activeLevel,
  onSelectLevel,
  getNodeProgress,
  isTopicLearned,
  onToggleTopic,
  onToggleNode,
  onEditNode,
  onDeleteNode,
}: RoadmapLevelViewProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const levels = getTrackLevels(track);
  const accent = TRACK_ACCENT_META[track.accent];

  const currentLevel =
    levels.find((lvl) => lvl.level === activeLevel) ?? levels[0];

  if (!currentLevel) {
    return null;
  }

  const levelNodes = getNodesForLevel(track, currentLevel.level);
  const currentProgress = getLevelProgress(
    track,
    currentLevel.level,
    getNodeProgress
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
    const allComplete = currentProgress.isComplete;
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
            getLevelProgress(track, lvlNum, getNodeProgress)
          }
          onSelectLevel={handleSelectLevel}
        />

        <div className="min-w-0 flex-1 space-y-5">
          <LevelHeaderCard
            level={currentLevel}
            totalLevels={levels.length}
            progress={currentProgress}
            progressIndicatorClass={accent.progressClass}
            onToggleLevelComplete={handleToggleLevelComplete}
          />

          <div className="space-y-4">
            {levelNodes.map((node) => {
              const p = getNodeProgress(node);
              return (
                <TechLearnCard
                  key={node.id}
                  node={node}
                  learnedCount={p.completed}
                  totalTopics={p.total}
                  isTopicLearned={isTopicLearned}
                  onToggleTopic={onToggleTopic}
                  onToggleNode={onToggleNode}
                  onEditNode={onEditNode}
                  onDeleteNode={onDeleteNode}
                />
              );
            })}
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
