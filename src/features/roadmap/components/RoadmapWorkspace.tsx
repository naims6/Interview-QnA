"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, RotateCcw } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/features/auth/context/AuthContext";
import { useRoadmapProgress } from "@/features/roadmap/context/RoadmapProgressContext";
import {
  ROADMAP_TRACKS,
  getRoadmapTrack,
  getTrackProgress,
  type RoadmapNode,
  type RoadmapTrackId,
} from "@/features/roadmap/data";
import { TRACK_ACCENT_META } from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";
import { NodeDetailDialog } from "./NodeDetailDialog";
import { RoadmapCanvas } from "./RoadmapCanvas";

interface RoadmapWorkspaceProps {
  trackId: RoadmapTrackId;
}

export function RoadmapWorkspace({ trackId }: RoadmapWorkspaceProps) {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const {
    isTopicLearned,
    getNodeProgress,
    isNodeLearned,
    toggleTopic,
    toggleNode,
    resetTrackProgress,
  } = useRoadmapProgress();
  const [selectedNode, setSelectedNode] = useState<RoadmapNode | null>(null);

  const track = getRoadmapTrack(trackId);
  const accent = TRACK_ACCENT_META[track.accent];
  const progress = getTrackProgress(track, isNodeLearned);

  const handleToggleNode = (node: RoadmapNode) => {
    if (!isAuthenticated) {
      router.push("/login?reason=auth-required");
      return;
    }
    toggleNode(node);
  };

  const handleToggleTopic = (nodeId: string, topic: string) => {
    if (!isAuthenticated) {
      router.push("/login?reason=auth-required");
      return;
    }
    toggleTopic(nodeId, topic);
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
      <AppHeader
        maxWidthClass="max-w-none"
        leadingSlot={
          <Button asChild variant="ghost" size="icon-sm" aria-label="All roadmaps">
            <Link href="/roadmap">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        }
      />

      {/* Full-width compact toolbar */}
      <div className="border-b border-border bg-card/40 px-4 py-2.5 sm:px-6">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {ROADMAP_TRACKS.map((item) => {
              const active = item.id === track.id;
              return (
                <Link
                  key={item.id}
                  href={`/roadmap/${item.id}`}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-medium transition-colors",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  )}
                >
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      active
                        ? "bg-background"
                        : TRACK_ACCENT_META[item.accent].dotClass
                    )}
                  />
                  {item.title}
                </Link>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
            <span className="text-xs text-muted-foreground">
              Last updated: {track.lastUpdated}
            </span>

            <div className="flex items-center gap-2.5">
              <Progress
                value={progress.percentage}
                className="h-1.5 w-24 sm:w-28"
                indicatorClassName={accent.progressClass}
              />
              <span className="text-xs font-medium tabular-nums text-muted-foreground">
                {progress.completed}/{progress.total}
              </span>
            </div>

            {isAuthenticated && progress.completed > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={() => resetTrackProgress(track.id)}
                className="h-7 cursor-pointer px-2 text-xs text-muted-foreground hover:text-foreground"
              >
                <RotateCcw className="mr-1 h-3 w-3" aria-hidden="true" />
                Reset
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Full-space canvas */}
      <main className="relative min-h-0 flex-1 overflow-hidden">
        <RoadmapCanvas
          nodes={track.nodes}
          edges={track.edges}
          getNodeProgress={getNodeProgress}
          onSelectNode={setSelectedNode}
          onToggleNode={handleToggleNode}
        />
      </main>

      <NodeDetailDialog
        node={selectedNode}
        learnedCount={selectedNode ? getNodeProgress(selectedNode).completed : 0}
        isTopicLearned={isTopicLearned}
        isAuthenticated={isAuthenticated}
        onClose={() => setSelectedNode(null)}
        onToggleTopic={handleToggleTopic}
        onToggleNode={handleToggleNode}
      />
    </div>
  );
}
