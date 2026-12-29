"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Layers,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  Workflow,
} from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/features/auth/context/AuthContext";
import {
  useCustomRoadmaps,
  type CustomNodeInput,
  type NodePlacement,
} from "@/features/roadmap/context/CustomRoadmapsContext";
import { useRoadmapProgress } from "@/features/roadmap/context/RoadmapProgressContext";
import {
  ROADMAP_TRACKS,
  getRoadmapTrack,
  getTrackLevels,
  getTrackProgress,
  type RoadmapNode,
  type RoadmapTrack,
  type RoadmapTrackId,
  type RoadmapViewMode,
} from "@/features/roadmap/data";
import { TRACK_ACCENT_META } from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";
import { CreateRoadmapDialog } from "./CreateRoadmapDialog";
import { RoadmapLevelView } from "./levels-mode/RoadmapLevelView";
import { NodeFormDialog } from "./NodeFormDialog";
import { NodeDetailDialog } from "./steps-mode/NodeDetailDialog";
import { RoadmapCanvas } from "./steps-mode/RoadmapCanvas";

interface RoadmapWorkspaceProps {
  trackId?: RoadmapTrackId;
  customTrackId?: string;
  initialMode?: RoadmapViewMode;
  initialLevel?: number;
}

export function RoadmapWorkspace({
  trackId,
  customTrackId,
  initialMode,
  initialLevel,
}: RoadmapWorkspaceProps) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { isAuthenticated } = useAuth();
  const {
    isTopicLearned,
    getNodeProgress,
    isNodeLearned,
    toggleTopic,
    toggleNode,
    resetTrackProgress,
  } = useRoadmapProgress();
  const {
    customRoadmaps,
    isLoaded,
    getCustomRoadmap,
    updateRoadmap,
    deleteRoadmap,
    addNode,
    updateNode,
    deleteNode,
  } = useCustomRoadmaps();

  const [selectedNode, setSelectedNode] = useState<RoadmapNode | null>(null);
  const [nodeDialogOpen, setNodeDialogOpen] = useState(false);
  const [editingNode, setEditingNode] = useState<RoadmapNode | null>(null);
  const [editMetaOpen, setEditMetaOpen] = useState(false);

  const isCustomMode = Boolean(customTrackId);
  const customTrack = customTrackId ? getCustomRoadmap(customTrackId) : undefined;
  const track: RoadmapTrack | undefined = isCustomMode
    ? customTrack
    : trackId
      ? getRoadmapTrack(trackId)
      : undefined;

  if (isCustomMode && !isLoaded) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background text-sm text-muted-foreground">
        Loading roadmap...
      </div>
    );
  }

  if (!track) {
    return (
      <div className="flex min-h-dvh flex-col bg-background text-foreground">
        <AppHeader
          leadingSlot={
            <Button
              asChild
              variant="ghost"
              size="icon-sm"
              aria-label="All roadmaps"
            >
              <Link href="/roadmap">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
          }
        />
        <main className="flex flex-1 flex-col items-center justify-center gap-4 px-4 text-center">
          <h1 className="text-xl font-semibold">Roadmap not found</h1>
          <p className="max-w-sm text-sm text-muted-foreground">
            This custom roadmap does not exist or belongs to another account.
          </p>
          <Button asChild size="sm">
            <Link href="/roadmap">Back to Roadmaps</Link>
          </Button>
        </main>
      </div>
    );
  }

  const accent = TRACK_ACCENT_META[track.accent];
  const progress = getTrackProgress(track, isNodeLearned);
  const allTracks: RoadmapTrack[] = [...customRoadmaps, ...ROADMAP_TRACKS];

  const queryMode = searchParams.get("mode");
  const activeMode: RoadmapViewMode =
    initialMode ?? (queryMode === "steps" ? "steps" : "levels");

  const trackLevels = getTrackLevels(track);
  const queryLevel = Number(searchParams.get("level"));
  const resolvedLevel =
    initialLevel ??
    (Number.isFinite(queryLevel) && queryLevel > 0 ? queryLevel : 1);
  const activeLevel =
    trackLevels.find((l) => l.level === resolvedLevel)?.level ??
    trackLevels[0]?.level ??
    1;

  const handleModeChange = (nextMode: RoadmapViewMode) => {
    if (nextMode === activeMode) return;
    if (nextMode === "levels") {
      if (!isCustomMode && trackId) {
        router.push(`/roadmap/${trackId}/level/${activeLevel}`);
        return;
      }
      const params = new URLSearchParams(searchParams.toString());
      params.set("mode", "levels");
      params.set("level", String(activeLevel));
      router.replace(`${pathname}?${params.toString()}`);
      return;
    }

    // Switching back to Step-by-Step mode
    if (!isCustomMode && trackId) {
      router.push(`/roadmap/${trackId}?mode=steps`);
      return;
    }
    const params = new URLSearchParams(searchParams.toString());
    params.set("mode", "steps");
    params.delete("level");
    router.replace(`${pathname}?${params.toString()}`);
  };

  const handleSelectLevel = (levelNumber: number) => {
    if (!isCustomMode && trackId) {
      router.push(`/roadmap/${trackId}/level/${levelNumber}`);
      return;
    }
    const params = new URLSearchParams(searchParams.toString());
    params.set("mode", "levels");
    params.set("level", String(levelNumber));
    router.replace(`${pathname}?${params.toString()}`);
  };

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

  const handleOpenAddNode = () => {
    if (!isAuthenticated) {
      router.push("/login?reason=auth-required");
      return;
    }
    setEditingNode(null);
    setNodeDialogOpen(true);
  };

  const handleOpenEditNode = (node: RoadmapNode) => {
    setEditingNode(node);
    setNodeDialogOpen(true);
  };

  const handleNodeFormSubmit = (
    values: CustomNodeInput,
    placement: NodePlacement
  ) => {
    if (!customTrack) return;
    if (editingNode) {
      updateNode(customTrack.id, editingNode.id, values, placement);
    } else {
      addNode(customTrack.id, values, placement);
    }
  };

  const handleDeleteNode = (node: RoadmapNode) => {
    if (!customTrack) return;
    deleteNode(customTrack.id, node.id);
    if (selectedNode?.id === node.id) {
      setSelectedNode(null);
    }
  };

  const handleDeleteRoadmap = () => {
    if (!customTrack) return;
    deleteRoadmap(customTrack.id);
    router.push("/roadmap");
  };

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
      <AppHeader
        leadingSlot={
          <Button
            asChild
            variant="ghost"
            size="icon-sm"
            aria-label="All roadmaps"
          >
            <Link href="/roadmap">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
        }
      />

      {/* Contained compact toolbar */}
      <div className="border-b border-border bg-card/50 px-4 py-2.5 sm:px-6">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-2.5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center justify-between gap-2 sm:justify-start">
            {/* Career Track Dropdown */}
            <Select
              value={track.id}
              onValueChange={(nextId) => {
                const target = allTracks.find((t) => t.id === nextId);
                if (!target) return;
                const href = target.isCustom
                  ? `/roadmap/custom/${target.id}${activeMode === "levels" ? "?mode=levels&level=1" : "?mode=steps"}`
                  : activeMode === "levels"
                    ? `/roadmap/${target.id}/level/1`
                    : `/roadmap/${target.id}?mode=steps`;
                router.push(href);
              }}
            >
              <SelectTrigger
                aria-label="Select career track"
                className="h-9 min-w-[165px] flex-1 cursor-pointer rounded-xl border-border bg-card px-3 text-xs font-medium shadow-xs sm:w-52 sm:flex-none dark:bg-card dark:hover:bg-accent/40"
              >
                <SelectValue>
                  <span className="flex items-center gap-2">
                    <span
                      className={cn(
                        "h-2 w-2 shrink-0 rounded-full",
                        accent.dotClass
                      )}
                    />
                    <span className="truncate font-semibold text-foreground">
                      {track.title}
                    </span>
                  </span>
                </SelectValue>
              </SelectTrigger>

              <SelectContent
                position="popper"
                className="min-w-[220px] rounded-xl border-border bg-popover p-1.5 text-popover-foreground shadow-lg"
              >
                {customRoadmaps.length > 0 && (
                  <SelectGroup className="mb-1 border-b border-border/70 pb-1">
                    <SelectLabel className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                      Custom Roadmaps
                    </SelectLabel>
                    {customRoadmaps.map((item) => {
                      const itemProgress = getTrackProgress(
                        item,
                        isNodeLearned
                      );
                      return (
                        <SelectItem
                          key={item.id}
                          value={item.id}
                          className="cursor-pointer rounded-lg py-2 pr-8 pl-2.5"
                        >
                          <div className="flex w-full items-center justify-between gap-3">
                            <span className="flex items-center gap-2">
                              <span
                                className={cn(
                                  "h-2 w-2 shrink-0 rounded-full",
                                  TRACK_ACCENT_META[item.accent].dotClass
                                )}
                              />
                              <span className="truncate font-medium text-foreground">
                                {item.title}
                              </span>
                            </span>
                            <span className="text-[11px] tabular-nums text-muted-foreground">
                              {itemProgress.percentage}%
                            </span>
                          </div>
                        </SelectItem>
                      );
                    })}
                  </SelectGroup>
                )}

                <SelectGroup>
                  <SelectLabel className="px-2 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    Career Tracks
                  </SelectLabel>
                  {ROADMAP_TRACKS.map((item) => {
                    const itemProgress = getTrackProgress(item, isNodeLearned);
                    return (
                      <SelectItem
                        key={item.id}
                        value={item.id}
                        className="cursor-pointer rounded-lg py-2 pr-8 pl-2.5"
                      >
                        <div className="flex w-full items-center justify-between gap-3">
                          <span className="flex items-center gap-2">
                            <span
                              className={cn(
                                "h-2 w-2 shrink-0 rounded-full",
                                TRACK_ACCENT_META[item.accent].dotClass
                              )}
                            />
                            <span className="font-medium text-foreground">
                              {item.title}
                            </span>
                          </span>
                          <span className="text-[11px] tabular-nums text-muted-foreground">
                            {itemProgress.percentage}%
                          </span>
                        </div>
                      </SelectItem>
                    );
                  })}
                </SelectGroup>
              </SelectContent>
            </Select>

            {/* Two-mode segmented switcher */}
            <div
              role="group"
              aria-label="Roadmap view mode"
              className="inline-flex shrink-0 items-center rounded-xl border border-border bg-muted/60 p-0.5"
            >
              <button
                type="button"
                onClick={() => handleModeChange("levels")}
                aria-pressed={activeMode === "levels"}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3",
                  activeMode === "levels"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Levels</span>
              </button>
              <button
                type="button"
                onClick={() => handleModeChange("steps")}
                aria-pressed={activeMode === "steps"}
                className={cn(
                  "inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors sm:px-3",
                  activeMode === "steps"
                    ? "bg-background text-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Steps</span>
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
            {isCustomMode && (
              <div className="flex items-center gap-1.5">
                <Button
                  type="button"
                  size="xs"
                  onClick={handleOpenAddNode}
                  className="h-7 cursor-pointer px-2.5 text-xs"
                >
                  <Plus className="mr-1 h-3.5 w-3.5" aria-hidden="true" />
                  Add Step
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Edit roadmap details"
                  onClick={() => setEditMetaOpen(true)}
                  className="h-7 w-7 cursor-pointer text-muted-foreground hover:text-foreground"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  aria-label="Delete roadmap"
                  onClick={handleDeleteRoadmap}
                  className="h-7 w-7 cursor-pointer text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            )}

            <span className="hidden text-xs text-muted-foreground lg:inline">
              Updated {track.lastUpdated}
            </span>

            <div className="flex flex-1 items-center gap-2.5 md:flex-none">
              <Progress
                value={progress.percentage}
                className="h-1.5 flex-1 md:w-28 md:flex-none"
                indicatorClassName={accent.progressClass}
              />
              <span className="shrink-0 text-xs font-medium tabular-nums text-muted-foreground">
                {progress.completed}/{progress.total}
              </span>
            </div>

            {isAuthenticated && progress.completed > 0 && (
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={() => resetTrackProgress(track)}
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
        {isCustomMode && track.nodes.length === 0 ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-4 text-center">
            <div className="rounded-2xl border border-dashed border-border bg-card/80 px-8 py-8">
              <h2 className="text-base font-semibold">
                Start building &ldquo;{track.title}&rdquo;
              </h2>
              <p className="mt-1 max-w-sm text-xs text-muted-foreground">
                Add your first step to map out technologies, topics, and track
                your progress.
              </p>
              <Button
                type="button"
                size="sm"
                onClick={handleOpenAddNode}
                className="mt-4 cursor-pointer"
              >
                <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />
                Add First Step
              </Button>
            </div>
          </div>
        ) : activeMode === "levels" ? (
          <RoadmapLevelView
            track={track}
            activeLevel={activeLevel}
            onSelectLevel={handleSelectLevel}
            getNodeProgress={getNodeProgress}
            isTopicLearned={isTopicLearned}
            onToggleTopic={handleToggleTopic}
            onToggleNode={handleToggleNode}
            onEditNode={isCustomMode ? handleOpenEditNode : undefined}
            onDeleteNode={isCustomMode ? handleDeleteNode : undefined}
          />
        ) : (
          <RoadmapCanvas
            nodes={track.nodes}
            edges={track.edges}
            getNodeProgress={getNodeProgress}
            onSelectNode={setSelectedNode}
            onToggleNode={handleToggleNode}
          />
        )}
      </main>

      <NodeDetailDialog
        node={selectedNode}
        learnedCount={selectedNode ? getNodeProgress(selectedNode).completed : 0}
        isTopicLearned={isTopicLearned}
        isAuthenticated={isAuthenticated}
        onClose={() => setSelectedNode(null)}
        onToggleTopic={handleToggleTopic}
        onToggleNode={handleToggleNode}
        onEditNode={isCustomMode ? handleOpenEditNode : undefined}
        onDeleteNode={isCustomMode ? handleDeleteNode : undefined}
      />

      {isCustomMode && customTrack && (
        <>
          <NodeFormDialog
            open={nodeDialogOpen}
            onOpenChange={(open) => {
              setNodeDialogOpen(open);
              if (!open) setEditingNode(null);
            }}
            existingNodes={customTrack.nodes}
            editingNode={editingNode}
            onSubmit={handleNodeFormSubmit}
          />

          <CreateRoadmapDialog
            open={editMetaOpen}
            onOpenChange={setEditMetaOpen}
            mode="edit"
            initialTitle={customTrack.title}
            initialAccent={customTrack.accent}
            onSubmit={(values) => updateRoadmap(customTrack.id, values)}
          />
        </>
      )}
    </div>
  );
}
