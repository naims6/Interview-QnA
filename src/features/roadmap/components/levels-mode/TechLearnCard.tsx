"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Lock,
  Pencil,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CustomNodeInput } from "@/features/roadmap/context/CustomRoadmapsContext";
import {
  addSubtopicsToDetails,
  removeSubtopicFromDetails,
  removeTopicDetailsEntry,
} from "@/features/roadmap/data";
import type { RoadmapLevel, RoadmapNode } from "@/features/roadmap/data/types";
import { NODE_ICONS } from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";

interface TechLearnCardProps {
  node: RoadmapNode;
  learnedCount: number;
  totalTopics: number;
  isTopicLearned: (nodeId: string, topic: string) => boolean;
  onToggleTopic: (nodeId: string, topic: string) => void;
  onToggleNode: (node: RoadmapNode) => void;
  isEditMode?: boolean;
  isSelected?: boolean;
  isLocked?: boolean;
  hasLaterProgress?: boolean;
  lockReason?: string | null;
  levels?: RoadmapLevel[];
  occupiedLevels?: number[];
  onSelectNode?: (node: RoadmapNode) => void;
  onUpdateNode?: (nodeId: string, patch: Partial<CustomNodeInput>) => void;
  onDeleteNode?: (node: RoadmapNode) => void;
}

export function TechLearnCard({
  node,
  learnedCount,
  totalTopics,
  isTopicLearned,
  onToggleTopic,
  onToggleNode,
  isEditMode = false,
  isSelected = false,
  isLocked = false,
  hasLaterProgress = false,
  lockReason = null,
  levels = [],
  occupiedLevels = [],
  onSelectNode,
  onUpdateNode,
  onDeleteNode,
}: TechLearnCardProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>(
    {}
  );
  const [topicDraft, setTopicDraft] = useState("");
  const [subtopicDrafts, setSubtopicDrafts] = useState<Record<string, string>>(
    {}
  );
  const [confirmDelete, setConfirmDelete] = useState(false);
  const Icon = NODE_ICONS[node.iconKey];
  const stepLabel = String(node.step).padStart(2, "0");
  const isComplete = totalTopics > 0 && learnedCount === totalTopics;
  const currentLevel = node.level ?? Math.max(1, Math.ceil(node.step / 2));

  const subtopicsByTitle = new Map(
    (node.topicDetails ?? []).map((item) => [
      item.title,
      item.subtopics ?? item.keyConcepts ?? [],
    ])
  );

  const toggleTopicExpand = (topic: string) => {
    setExpandedTopics((prev) => ({
      ...prev,
      [topic]: !prev[topic],
    }));
  };

  const commitTopics = (raw: string) => {
    if (!onUpdateNode) return;
    const incoming = raw
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);
    if (incoming.length === 0) return;
    const next = [...node.topics];
    for (const item of incoming) {
      if (!next.includes(item)) {
        next.push(item);
      }
    }
    onUpdateNode(node.id, { topics: next });
    setTopicDraft("");
  };

  return (
    <article
      onClick={() => {
        if (isEditMode && onSelectNode) {
          onSelectNode(node);
        }
      }}
      className={cn(
        "overflow-hidden rounded-2xl border bg-card transition-all",
        !isEditMode &&
          (isComplete
            ? "border-emerald-500/45 bg-emerald-500/[0.02]"
            : "border-border"),
        isEditMode &&
          (isSelected
            ? "border-foreground ring-2 ring-foreground/20 shadow-sm"
            : "cursor-pointer border-border hover:border-foreground/35")
      )}
    >
      {/* Collapsible Card Header */}
      <div className="flex items-center justify-between gap-2 p-4 sm:p-5">
        <button
          type="button"
          onClick={(e) => {
            if (isEditMode && onSelectNode) {
              e.stopPropagation();
              onSelectNode(node);
              return;
            }
            setIsOpen((prev) => !prev);
          }}
          aria-expanded={isOpen}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left sm:gap-3.5"
        >
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors",
              !isEditMode && isComplete
                ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                : "border-border bg-muted/50 text-foreground"
            )}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-semibold tabular-nums text-muted-foreground">
                {stepLabel}
              </span>
              <span
                className={cn(
                  "text-[11px] font-medium tabular-nums",
                  !isEditMode && isComplete
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-muted-foreground"
                )}
              >
                {isEditMode
                  ? `· ${totalTopics} ${totalTopics === 1 ? "topic" : "topics"}`
                  : `· ${learnedCount}/${totalTopics}`}
              </span>
              {!isEditMode && isLocked && (
                <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
                  <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                  {lockReason ?? "Locked"}
                </span>
              )}
            </div>
            <h2 className="truncate text-base font-semibold tracking-tight text-foreground sm:text-lg">
              {node.title.trim() || "Untitled Step"}
            </h2>
          </div>
        </button>

        <div
          className="flex shrink-0 items-center gap-1"
          onClick={(e) => e.stopPropagation()}
        >
          {isEditMode ? (
            <>
              {levels.length > 1 &&
                onUpdateNode &&
                levels.some(
                  (lvl) =>
                    lvl.level === currentLevel ||
                    !occupiedLevels.includes(lvl.level)
                ) && (
                  <select
                    aria-label={`Move ${node.title || "step"} to level`}
                    value={currentLevel}
                    onChange={(e) =>
                      onUpdateNode(node.id, { level: Number(e.target.value) })
                    }
                    className="h-7 cursor-pointer rounded-lg border border-border bg-background px-2 text-[11px] font-medium text-muted-foreground transition-colors hover:border-foreground/30 hover:text-foreground"
                  >
                    {levels.map((lvl) => {
                      const isOccupied =
                        lvl.level !== currentLevel &&
                        occupiedLevels.includes(lvl.level);
                      return (
                        <option
                          key={lvl.level}
                          value={lvl.level}
                          disabled={isOccupied}
                        >
                          L{lvl.level}
                          {isOccupied ? " (full)" : ""}
                        </option>
                      );
                    })}
                  </select>
                )}
              {onSelectNode && (
                <Button
                  type="button"
                  variant={isSelected ? "secondary" : "ghost"}
                  size="icon-xs"
                  aria-label={`Inspect ${node.title || "step"}`}
                  onClick={() => onSelectNode(node)}
                  className="h-8 w-8 cursor-pointer text-muted-foreground hover:text-foreground"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
              )}
              {onDeleteNode &&
                (!confirmDelete ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Delete ${node.title || "step"}`}
                    onClick={() => setConfirmDelete(true)}
                    className="h-8 w-8 cursor-pointer text-muted-foreground hover:text-destructive"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                ) : (
                  <div className="flex items-center gap-1 rounded-lg border border-destructive/30 bg-destructive/10 px-1.5 py-0.5">
                    <button
                      type="button"
                      onClick={() => onDeleteNode(node)}
                      className="cursor-pointer px-1 text-[11px] font-semibold text-destructive hover:underline"
                    >
                      Delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(false)}
                      className="cursor-pointer px-1 text-[11px] text-muted-foreground hover:text-foreground"
                    >
                      Cancel
                    </button>
                  </div>
                ))}
            </>
          ) : (
            <Button
              type="button"
              size="xs"
              variant={isComplete ? "outline" : "secondary"}
              disabled={isLocked || (isComplete && hasLaterProgress)}
              title={
                isLocked
                  ? lockReason ?? "Complete previous step to unlock"
                  : isComplete && hasLaterProgress
                    ? "Clear progress on later steps first"
                    : undefined
              }
              onClick={() => onToggleNode(node)}
              className={cn(
                "h-8 cursor-pointer px-2.5 text-xs disabled:cursor-not-allowed sm:px-3",
                isComplete &&
                  "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
              )}
            >
              {isLocked ? (
                <Lock className="h-3.5 w-3.5 sm:mr-1" aria-hidden="true" />
              ) : (
                <Check className="h-3.5 w-3.5 sm:mr-1" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isComplete ? "Completed" : "Mark All"}
              </span>
            </Button>
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? `Collapse ${node.title}` : `Expand ${node.title}`}
            aria-expanded={isOpen}
            className="h-8 w-8 cursor-pointer text-muted-foreground hover:text-foreground"
          >
            <ChevronDown
              className={cn(
                "h-4 w-4 transition-transform duration-200",
                isOpen && "rotate-180"
              )}
              aria-hidden="true"
            />
          </Button>
        </div>
      </div>

      {/* Collapsible Body */}
      {isOpen && (
        <div
          className="border-t border-border/70 px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5 sm:pt-4"
          onClick={(e) => {
            if (isEditMode) e.stopPropagation();
          }}
        >
          {isEditMode ? (
            <div className="space-y-3">
              {node.topics.length > 0 && (
                <div className="space-y-1.5">
                  {node.topics.map((topic) => {
                    const subtopics = subtopicsByTitle.get(topic) ?? [];
                    const isTopicExpanded = Boolean(expandedTopics[topic]);
                    const subDraft = subtopicDrafts[topic] ?? "";

                    return (
                      <div
                        key={topic}
                        className="rounded-xl border border-border/70 bg-background/60"
                      >
                        <div className="flex items-center gap-2 px-3 py-2.5">
                          <button
                            type="button"
                            onClick={() => toggleTopicExpand(topic)}
                            aria-expanded={isTopicExpanded}
                            className="flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 text-left"
                          >
                            <span className="min-w-0 flex-1 truncate text-sm font-medium text-foreground">
                              {topic}
                            </span>
                            <span className="flex shrink-0 items-center gap-1.5 text-[11px] tabular-nums text-muted-foreground">
                              {subtopics.length > 0 && (
                                <span>
                                  {subtopics.length}{" "}
                                  {subtopics.length === 1
                                    ? "subtopic"
                                    : "subtopics"}
                                </span>
                              )}
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 transition-transform duration-200",
                                  isTopicExpanded && "rotate-180"
                                )}
                                aria-hidden="true"
                              />
                            </span>
                          </button>

                          {onUpdateNode && (
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateNode(node.id, {
                                  topics: node.topics.filter(
                                    (t) => t !== topic
                                  ),
                                  topicDetails: removeTopicDetailsEntry(
                                    node.topicDetails,
                                    topic
                                  ),
                                })
                              }
                              aria-label={`Remove ${topic}`}
                              className="shrink-0 cursor-pointer rounded-sm p-0.5 text-muted-foreground hover:text-destructive"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>

                        {isTopicExpanded && (
                          <div className="space-y-2 border-t border-border/50 px-4 py-2.5">
                            {subtopics.length > 0 && (
                              <ul className="space-y-1.5">
                                {subtopics.map((sub) => (
                                  <li
                                    key={sub}
                                    className="flex items-center justify-between gap-2 text-xs text-muted-foreground"
                                  >
                                    <span className="flex min-w-0 items-center gap-2">
                                      <span
                                        className="h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60"
                                        aria-hidden="true"
                                      />
                                      <span className="truncate">{sub}</span>
                                    </span>
                                    {onUpdateNode && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          onUpdateNode(node.id, {
                                            topicDetails:
                                              removeSubtopicFromDetails(
                                                node.topicDetails,
                                                topic,
                                                sub
                                              ),
                                          })
                                        }
                                        aria-label={`Remove ${sub}`}
                                        className="shrink-0 cursor-pointer text-muted-foreground hover:text-destructive"
                                      >
                                        <X className="h-3 w-3" />
                                      </button>
                                    )}
                                  </li>
                                ))}
                              </ul>
                            )}

                            {onUpdateNode && (
                              <div className="flex gap-1.5">
                                <Input
                                  value={subDraft}
                                  onChange={(e) =>
                                    setSubtopicDrafts((prev) => ({
                                      ...prev,
                                      [topic]: e.target.value,
                                    }))
                                  }
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" || e.key === ",") {
                                      e.preventDefault();
                                      if (!subDraft.trim()) return;
                                      onUpdateNode(node.id, {
                                        topicDetails: addSubtopicsToDetails(
                                          node.topicDetails,
                                          topic,
                                          subDraft
                                        ),
                                      });
                                      setSubtopicDrafts((prev) => ({
                                        ...prev,
                                        [topic]: "",
                                      }));
                                    }
                                  }}
                                  placeholder="+ Add subtopic (Enter or comma-separated)..."
                                  className="h-7 text-xs"
                                />
                                <Button
                                  type="button"
                                  variant="secondary"
                                  size="xs"
                                  disabled={!subDraft.trim()}
                                  onClick={() => {
                                    if (!subDraft.trim()) return;
                                    onUpdateNode(node.id, {
                                      topicDetails: addSubtopicsToDetails(
                                        node.topicDetails,
                                        topic,
                                        subDraft
                                      ),
                                    });
                                    setSubtopicDrafts((prev) => ({
                                      ...prev,
                                      [topic]: "",
                                    }));
                                  }}
                                  className="h-7 shrink-0 cursor-pointer px-2 text-xs"
                                >
                                  <Plus className="h-3 w-3" />
                                </Button>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {onUpdateNode && (
                <div className="flex gap-1.5">
                  <Input
                    value={topicDraft}
                    onChange={(e) => setTopicDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === ",") {
                        e.preventDefault();
                        commitTopics(topicDraft);
                      }
                    }}
                    placeholder="+ Add topic (Enter or comma-separated)..."
                    className="h-8 text-xs"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    size="xs"
                    disabled={!topicDraft.trim()}
                    onClick={() => commitTopics(topicDraft)}
                    className="h-8 shrink-0 cursor-pointer px-2.5 text-xs"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </Button>
                </div>
              )}
            </div>
          ) : (
            <>
              {node.topics.length > 0 && (
                <div className="space-y-1.5">
                  {node.topics.map((topic) => {
                    const checked = isTopicLearned(node.id, topic);
                    const subtopics = subtopicsByTitle.get(topic) ?? [];
                    const hasSubtopics = subtopics.length > 0;
                    const isTopicExpanded = Boolean(expandedTopics[topic]);
                    const topicDisabled =
                      isLocked || (checked && isComplete && hasLaterProgress);
                    const topicDisabledReason = isLocked
                      ? lockReason ?? "Complete previous step to unlock"
                      : checked && isComplete && hasLaterProgress
                        ? "Clear progress on later steps first"
                        : undefined;

                    return (
                      <div
                        key={topic}
                        className={cn(
                          "rounded-xl border transition-colors",
                          checked
                            ? "border-emerald-500/40 bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08]"
                            : isLocked
                              ? "border-border/50 bg-background/40 opacity-80"
                              : "border-border/70 bg-background/60 hover:border-foreground/25"
                        )}
                      >
                        <div className="flex items-center gap-2 px-3 py-2.5">
                          <button
                            type="button"
                            disabled={topicDisabled}
                            title={topicDisabledReason}
                            onClick={() => onToggleTopic(node.id, topic)}
                            aria-pressed={checked}
                            aria-label={
                              topicDisabled
                                ? `${topic} (${topicDisabledReason})`
                                : checked
                                  ? `Mark ${topic} as not learned`
                                  : `Mark ${topic} as learned`
                            }
                            className="flex shrink-0 cursor-pointer items-center justify-center rounded-full p-0.5 transition-transform hover:scale-110 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:scale-100"
                          >
                            {checked ? (
                              <CheckCircle2
                                className="h-4 w-4 text-emerald-500"
                                aria-hidden="true"
                              />
                            ) : isLocked ? (
                              <Lock
                                className="h-3.5 w-3.5 text-muted-foreground/60"
                                aria-hidden="true"
                              />
                            ) : (
                              <Circle
                                className="h-4 w-4 text-muted-foreground/45 hover:text-foreground/70"
                                aria-hidden="true"
                              />
                            )}
                          </button>

                          {hasSubtopics ? (
                            <button
                              type="button"
                              onClick={() => toggleTopicExpand(topic)}
                              aria-expanded={isTopicExpanded}
                              className="flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 text-left"
                            >
                              <span className="min-w-0 flex-1 text-sm font-medium text-foreground">
                                {topic}
                              </span>
                              <ChevronDown
                                className={cn(
                                  "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200",
                                  isTopicExpanded && "rotate-180"
                                )}
                                aria-hidden="true"
                              />
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={topicDisabled}
                              title={topicDisabledReason}
                              onClick={() => onToggleTopic(node.id, topic)}
                              className="min-w-0 flex-1 cursor-pointer text-left text-sm font-medium text-foreground disabled:cursor-not-allowed"
                            >
                              {topic}
                            </button>
                          )}
                        </div>

                        {hasSubtopics && isTopicExpanded && (
                          <ul className="space-y-1.5 border-t border-border/50 px-4 py-2.5 pl-10">
                            {subtopics.map((sub) => (
                              <li
                                key={sub}
                                className="flex items-center gap-2 text-xs text-muted-foreground"
                              >
                                <span
                                  className="h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60"
                                  aria-hidden="true"
                                />
                                <span>{sub}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {node.qnaHref && (
            <div className="mt-4 flex justify-end">
              <Button asChild variant="outline" size="xs" className="h-8 px-3">
                <Link href={node.qnaHref}>
                  Practice Q&amp;A
                  <ArrowUpRight className="ml-1 h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            </div>
          )}
        </div>
      )}
    </article>
  );
}
