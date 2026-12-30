"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Plus, Search, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { CustomNodeInput } from "@/features/roadmap/context/CustomRoadmapsContext";
import {
  addSubtopicsToDetails,
  getSubtopicsForTopic,
  removeSubtopicFromDetails,
  removeTopicDetailsEntry,
  type NodeIconKey,
  type RoadmapLevel,
  type RoadmapNode,
} from "@/features/roadmap/data";
import {
  NODE_ICONS,
  NODE_ICON_OPTIONS,
} from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";

interface NodeInspectorPanelProps {
  node: RoadmapNode;
  levels: RoadmapLevel[];
  occupiedLevels?: number[];
  autoFocusTitle?: boolean;
  onChange: (nodeId: string, patch: Partial<CustomNodeInput>) => void;
  onDelete: (node: RoadmapNode) => void;
  onClose: () => void;
}

export function NodeInspectorPanel({
  node,
  levels,
  occupiedLevels = [],
  autoFocusTitle = false,
  onChange,
  onDelete,
  onClose,
}: NodeInspectorPanelProps) {
  const [iconPickerOpen, setIconPickerOpen] = useState(false);
  const [iconSearch, setIconSearch] = useState("");
  const [topicDraft, setTopicDraft] = useState("");
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>(
    {},
  );
  const [subtopicDrafts, setSubtopicDrafts] = useState<Record<string, string>>(
    {},
  );
  const [confirmDelete, setConfirmDelete] = useState(false);

  const titleInputRef = useRef<HTMLInputElement>(null);
  const iconPickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (autoFocusTitle) {
      const id = window.setTimeout(() => {
        titleInputRef.current?.focus();
        titleInputRef.current?.select();
      }, 20);
      return () => window.clearTimeout(id);
    }
  }, [node.id, autoFocusTitle]);

  useEffect(() => {
    if (!iconPickerOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (
        iconPickerRef.current &&
        !iconPickerRef.current.contains(e.target as Node)
      ) {
        setIconPickerOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [iconPickerOpen]);

  const filteredIcons = useMemo(() => {
    const q = iconSearch.trim().toLowerCase();
    if (!q) return NODE_ICON_OPTIONS;
    return NODE_ICON_OPTIONS.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) || opt.key.toLowerCase().includes(q),
    );
  }, [iconSearch]);

  const Icon = NODE_ICONS[node.iconKey];
  const currentLevel =
    node.level ?? Math.max(1, Math.ceil(node.step / 2));

  const commitTopics = (raw: string) => {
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
    onChange(node.id, { topics: next });
    setTopicDraft("");
  };

  const handleRemoveTopic = (topicToRemove: string) => {
    onChange(node.id, {
      topics: node.topics.filter((t) => t !== topicToRemove),
      topicDetails: removeTopicDetailsEntry(node.topicDetails, topicToRemove),
    });
  };

  const handleCommitSubtopics = (topicTitle: string) => {
    const raw = subtopicDrafts[topicTitle] ?? "";
    if (!raw.trim()) return;
    onChange(node.id, {
      topicDetails: addSubtopicsToDetails(node.topicDetails, topicTitle, raw),
    });
    setSubtopicDrafts((prev) => ({ ...prev, [topicTitle]: "" }));
  };

  const handleRemoveSubtopic = (topicTitle: string, subtopic: string) => {
    onChange(node.id, {
      topicDetails: removeSubtopicFromDetails(
        node.topicDetails,
        topicTitle,
        subtopic,
      ),
    });
  };

  return (
    <aside
      aria-label="Step inspector"
      className="fixed inset-x-0 bottom-0 z-40 flex max-h-[82dvh] flex-col rounded-t-2xl border-t border-border bg-card shadow-2xl md:static md:inset-auto md:z-20 md:h-full md:max-h-none md:w-84 md:shrink-0 md:rounded-none md:border-t-0 md:border-l md:shadow-none xl:w-96"
    >
      {/* Mobile drag handle */}
      <div className="flex justify-center pt-2 md:hidden" aria-hidden="true">
        <div className="h-1 w-10 rounded-full bg-border" />
      </div>

      {/* Header */}
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-semibold tabular-nums text-foreground">
            Step {String(node.step).padStart(2, "0")}
          </span>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-xs"
          onClick={onClose}
          aria-label="Close inspector"
          className="h-7 w-7 cursor-pointer text-muted-foreground hover:text-foreground"
        >
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 space-y-5 overflow-y-auto px-4 py-4">
        {/* Identity: Icon + Title + Subtitle */}
        <div className="space-y-3">
          <div className="flex items-start gap-2.5">
            <div className="relative" ref={iconPickerRef}>
              <button
                type="button"
                onClick={() => setIconPickerOpen((prev) => !prev)}
                aria-label="Choose icon"
                title="Change icon"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-border bg-muted/50 text-foreground transition-colors hover:border-foreground/30 hover:bg-muted"
              >
                <Icon className="h-5 w-5" />
              </button>

              {iconPickerOpen && (
                <div className="absolute top-12 left-0 z-50 w-64 rounded-xl border border-border bg-popover p-2.5 text-popover-foreground shadow-xl">
                  <div className="relative mb-2">
                    <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
                    <Input
                      value={iconSearch}
                      onChange={(e) => setIconSearch(e.target.value)}
                      placeholder="Search icons..."
                      className="h-8 pl-8 text-xs"
                      autoFocus
                    />
                  </div>
                  <div className="grid max-h-44 grid-cols-6 gap-1 overflow-y-auto">
                    {filteredIcons.map((opt) => {
                      const OptIcon = NODE_ICONS[opt.key];
                      const selected = node.iconKey === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          title={opt.label}
                          onClick={() => {
                            onChange(node.id, { iconKey: opt.key as NodeIconKey });
                            setIconPickerOpen(false);
                          }}
                          className={cn(
                            "flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border transition-colors",
                            selected
                              ? "border-foreground bg-foreground text-background"
                              : "border-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
                          )}
                        >
                          <OptIcon className="h-4 w-4" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <Input
                ref={titleInputRef}
                value={node.title}
                onChange={(e) => onChange(node.id, { title: e.target.value })}
                placeholder="Step title (e.g. TypeScript)"
                maxLength={60}
                className="h-9 font-medium"
              />
            </div>
          </div>
        </div>

        {/* Level assignment */}
        {levels.length > 0 && (
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Level
            </label>
            <div className="flex flex-wrap gap-1.5">
              {levels.map((lvl) => {
                const active = currentLevel === lvl.level;
                const isOccupied =
                  !active && occupiedLevels.includes(lvl.level);
                return (
                  <button
                    key={lvl.level}
                    type="button"
                    disabled={isOccupied}
                    title={
                      isOccupied
                        ? `Level ${lvl.level} already has a step`
                        : undefined
                    }
                    onClick={() => onChange(node.id, { level: lvl.level })}
                    className={cn(
                      "cursor-pointer rounded-lg border px-2.5 py-1 text-xs font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-45",
                      active
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground",
                    )}
                  >
                    L{lvl.level}: {lvl.title}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Topics */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Topics ({node.topics.length})
            </label>
            <span className="text-[10px] text-muted-foreground">
              Enter or comma to add
            </span>
          </div>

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
              placeholder="e.g. Generics, Type Narrowing"
              className="h-8 text-xs"
            />
            <Button
              type="button"
              variant="secondary"
              size="xs"
              onClick={() => commitTopics(topicDraft)}
              disabled={!topicDraft.trim()}
              className="h-8 shrink-0 cursor-pointer px-2.5 text-xs"
            >
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </div>

          {node.topics.length > 0 ? (
            <div className="space-y-1.5 pt-1">
              {node.topics.map((topic) => {
                const subtopics = getSubtopicsForTopic(
                  node.topicDetails,
                  topic,
                );
                const isExpanded = Boolean(expandedTopics[topic]);
                const draft = subtopicDrafts[topic] ?? "";

                return (
                  <div
                    key={topic}
                    className="rounded-xl border border-border/80 bg-background/60"
                  >
                    <div className="flex items-center gap-2 px-2.5 py-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedTopics((prev) => ({
                            ...prev,
                            [topic]: !prev[topic],
                          }))
                        }
                        aria-expanded={isExpanded}
                        className="flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-2 text-left"
                      >
                        <span className="truncate text-xs font-medium text-foreground">
                          {topic}
                        </span>
                        <span className="flex shrink-0 items-center gap-1 text-[10px] tabular-nums text-muted-foreground">
                          {subtopics.length > 0 && (
                            <span>{subtopics.length} sub</span>
                          )}
                          <ChevronDown
                            className={cn(
                              "h-3.5 w-3.5 transition-transform duration-200",
                              isExpanded && "rotate-180",
                            )}
                          />
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveTopic(topic)}
                        aria-label={`Remove ${topic}`}
                        className="cursor-pointer rounded-sm p-0.5 text-muted-foreground hover:text-destructive"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    {isExpanded && (
                      <div className="space-y-2 border-t border-border/60 px-2.5 py-2">
                        {subtopics.length > 0 && (
                          <ul className="space-y-1">
                            {subtopics.map((sub) => (
                              <li
                                key={sub}
                                className="flex items-center justify-between gap-2 text-[11px] text-muted-foreground"
                              >
                                <span className="flex min-w-0 items-center gap-1.5">
                                  <span
                                    className="h-1 w-1 shrink-0 rounded-full bg-muted-foreground/60"
                                    aria-hidden="true"
                                  />
                                  <span className="truncate">{sub}</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleRemoveSubtopic(topic, sub)
                                  }
                                  aria-label={`Remove ${sub}`}
                                  className="shrink-0 cursor-pointer text-muted-foreground hover:text-destructive"
                                >
                                  <X className="h-3 w-3" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}

                        <div className="flex gap-1">
                          <Input
                            value={draft}
                            onChange={(e) =>
                              setSubtopicDrafts((prev) => ({
                                ...prev,
                                [topic]: e.target.value,
                              }))
                            }
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === ",") {
                                e.preventDefault();
                                handleCommitSubtopics(topic);
                              }
                            }}
                            placeholder="+ Add subtopic..."
                            className="h-7 text-[11px]"
                          />
                          <Button
                            type="button"
                            variant="secondary"
                            size="xs"
                            disabled={!draft.trim()}
                            onClick={() => handleCommitSubtopics(topic)}
                            className="h-7 shrink-0 cursor-pointer px-2 text-[11px]"
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="rounded-lg border border-dashed border-border/80 px-3 py-2 text-xs text-muted-foreground">
              No topics yet. Add topics to track granular progress.
            </p>
          )}
        </div>
      </div>

      {/* Footer: Safe 2-click inline delete */}
      <div className="flex items-center justify-between border-t border-border px-4 py-3">
        {!confirmDelete ? (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={() => setConfirmDelete(true)}
            className="h-7 cursor-pointer px-2 text-xs text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
          >
            <Trash2 className="mr-1.5 h-3.5 w-3.5" />
            Delete Step
          </Button>
        ) : (
          <div className="flex w-full items-center justify-between gap-2">
            <span className="text-xs font-medium text-destructive">
              Delete this step?
            </span>
            <div className="flex items-center gap-1.5">
              <Button
                type="button"
                variant="ghost"
                size="xs"
                onClick={() => setConfirmDelete(false)}
                className="h-7 cursor-pointer px-2.5 text-xs"
              >
                Cancel
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="xs"
                onClick={() => onDelete(node)}
                className="h-7 cursor-pointer px-2.5 text-xs"
              >
                Delete
              </Button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
