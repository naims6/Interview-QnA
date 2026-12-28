"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Pencil, Plus, Trash2 } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { AmbientFluidCanvas } from "@/components/home/AmbientFluidCanvas";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/features/auth/context/AuthContext";
import { useCustomRoadmaps } from "@/features/roadmap/context/CustomRoadmapsContext";
import { useRoadmapProgress } from "@/features/roadmap/context/RoadmapProgressContext";
import {
  ROADMAP_TRACKS,
  getTrackProgress,
  type CustomRoadmapTrack,
  type RoadmapAccent,
} from "@/features/roadmap/data";
import { TRACK_ACCENT_META } from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";
import { CreateRoadmapDialog } from "./CreateRoadmapDialog";

export function RoadmapHub() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { isNodeLearned } = useRoadmapProgress();
  const { customRoadmaps, createRoadmap, updateRoadmap, deleteRoadmap } =
    useCustomRoadmaps();

  const [isCardHovered, setIsCardHovered] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [editingRoadmap, setEditingRoadmap] =
    useState<CustomRoadmapTrack | null>(null);

  const handleOpenCreate = () => {
    if (!isAuthenticated) {
      router.push("/login?reason=auth-required");
      return;
    }
    setCreateOpen(true);
  };

  const handleCreateSubmit = ({
    title,
    accent,
  }: {
    title: string;
    accent: RoadmapAccent;
  }) => {
    const created = createRoadmap({ title, accent });
    if (created) {
      router.push(`/roadmap/custom/${created.id}`);
    }
  };

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden text-foreground">
      <AmbientFluidCanvas isFocused={isCardHovered} />

      <div className="relative z-10 flex min-h-dvh flex-col">
        <AppHeader sticky />

        <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center px-4 py-10 sm:px-6">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Roadmaps
            </h1>

            <Button
              type="button"
              size="sm"
              onClick={handleOpenCreate}
              className="cursor-pointer shadow-xs"
            >
              <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />
              Create Roadmap
            </Button>
          </div>

          {/* User-created custom roadmaps first */}
          <section className="mb-10">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold tracking-tight">
                My Custom Roadmaps
              </h2>
              {customRoadmaps.length > 0 && (
                <span className="text-xs text-muted-foreground">
                  {customRoadmaps.length}{" "}
                  {customRoadmaps.length === 1 ? "roadmap" : "roadmaps"}
                </span>
              )}
            </div>

            {customRoadmaps.length === 0 ? (
              <Card
                onMouseEnter={() => setIsCardHovered(true)}
                onMouseLeave={() => setIsCardHovered(false)}
                className="border-dashed border-border bg-card/70 backdrop-blur-sm"
              >
                <CardContent className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">
                      Build your own learning path
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Create a custom roadmap like &ldquo;2027&rdquo; or
                      &ldquo;My Full Stack&rdquo;, add nodes, and track your
                      progress.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={handleOpenCreate}
                    className="shrink-0 cursor-pointer"
                  >
                    <Plus className="mr-1.5 h-4 w-4" aria-hidden="true" />
                    New Roadmap
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                {customRoadmaps.map((track) => {
                  const accent = TRACK_ACCENT_META[track.accent];
                  const progress = getTrackProgress(track, isNodeLearned);

                  return (
                    <Card
                      key={track.id}
                      onMouseEnter={() => setIsCardHovered(true)}
                      onMouseLeave={() => setIsCardHovered(false)}
                      className="group relative h-full border-border bg-card/80 backdrop-blur-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-foreground/30 hover:shadow-sm"
                    >
                      <CardContent className="flex h-full flex-col justify-between gap-5 p-5">
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <Link
                              href={`/roadmap/custom/${track.id}`}
                              className="flex min-w-0 flex-1 items-center gap-2 focus-visible:outline-none"
                            >
                              <span
                                className={cn(
                                  "h-2 w-2 shrink-0 rounded-full",
                                  accent.dotClass
                                )}
                              />
                              <h3 className="truncate text-base font-semibold tracking-tight group-hover:underline">
                                {track.title}
                              </h3>
                            </Link>

                            <div className="flex shrink-0 items-center gap-0.5">
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                aria-label={`Rename ${track.title}`}
                                onClick={() => setEditingRoadmap(track)}
                                className="cursor-pointer text-muted-foreground hover:text-foreground"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </Button>
                              <Button
                                type="button"
                                variant="ghost"
                                size="icon-xs"
                                aria-label={`Delete ${track.title}`}
                                onClick={() => deleteRoadmap(track.id)}
                                className="cursor-pointer text-muted-foreground hover:text-destructive"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          </div>

                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="text-[10px]">
                              Custom
                            </Badge>
                            <span className="text-xs text-muted-foreground">
                              {track.nodes.length}{" "}
                              {track.nodes.length === 1 ? "node" : "nodes"}
                            </span>
                          </div>
                        </div>

                        <Link
                          href={`/roadmap/custom/${track.id}`}
                          className="space-y-2 focus-visible:outline-none"
                        >
                          <Progress
                            value={progress.percentage}
                            className="h-1.5"
                            indicatorClassName={accent.progressClass}
                          />
                          <div className="flex items-center justify-between text-xs tabular-nums text-muted-foreground">
                            <span>
                              {progress.completed} / {progress.total} learned
                            </span>
                            <span className="inline-flex items-center gap-1">
                              {progress.percentage}%
                              <ArrowRight
                                className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                        </Link>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            )}
          </section>

          {/* Built-in career roadmaps */}
          <section>
            <h2 className="mb-4 text-lg font-semibold tracking-tight">
              Career Roadmaps
            </h2>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {ROADMAP_TRACKS.map((track) => {
                const accent = TRACK_ACCENT_META[track.accent];
                const progress = getTrackProgress(track, isNodeLearned);

                return (
                  <Link
                    key={track.id}
                    href={`/roadmap/${track.id}`}
                    onMouseEnter={() => setIsCardHovered(true)}
                    onMouseLeave={() => setIsCardHovered(false)}
                    className="group block focus-visible:outline-none"
                  >
                    <Card className="h-full border-border bg-card/80 backdrop-blur-sm transition-all duration-150 group-hover:-translate-y-0.5 group-hover:border-foreground/30 group-hover:shadow-sm group-focus-visible:ring-2 group-focus-visible:ring-ring">
                      <CardContent className="flex h-full flex-col justify-between gap-6 p-5">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={cn(
                                "h-2 w-2 rounded-full",
                                accent.dotClass
                              )}
                            />
                            <h3 className="text-base font-semibold tracking-tight">
                              {track.title}
                            </h3>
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
          </section>
        </main>

        <Footer />
      </div>

      <CreateRoadmapDialog
        open={createOpen}
        onOpenChange={setCreateOpen}
        onSubmit={handleCreateSubmit}
      />

      <CreateRoadmapDialog
        open={Boolean(editingRoadmap)}
        onOpenChange={(open) => {
          if (!open) setEditingRoadmap(null);
        }}
        mode="edit"
        initialTitle={editingRoadmap?.title ?? ""}
        initialAccent={editingRoadmap?.accent ?? "sky"}
        onSubmit={(values) => {
          if (editingRoadmap) {
            updateRoadmap(editingRoadmap.id, values);
          }
        }}
      />
    </div>
  );
}
