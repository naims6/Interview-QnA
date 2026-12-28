"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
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
  getTrackProgress,
  type RoadmapNode,
  type RoadmapTrack,
  type RoadmapTrackId,
} from "@/features/roadmap/data";
import { TRACK_ACCENT_META } from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";
import { CreateRoadmapDialog } from "./CreateRoadmapDialog";
import { NodeDetailDialog } from "./NodeDetailDialog";
import { NodeFormDialog } from "./NodeFormDialog";
import { RoadmapCanvas } from "./RoadmapCanvas";

interface RoadmapWorkspaceProps {
  trackId?: RoadmapTrackId;
  customTrackId?: string;
}

export function RoadmapWorkspace({
  trackId,
  customTrackId,
}: RoadmapWorkspaceProps) {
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
          maxWidthClass="max-w-none"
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
        maxWidthClass="max-w-none"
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

      {/* Full-width compact toolbar */}
      <div className="border-b border-border bg-card/40 px-4 py-2.5 sm:px-6">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {allTracks.map((item) => {
              const active = item.id === track.id;
              const href = item.isCustom
                ? `/roadmap/custom/${item.id}`
                : `/roadmap/${item.id}`;
              return (
                <Link
                  key={item.id}
                  href={href}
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
