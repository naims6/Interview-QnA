"use client";

import { useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import type {
  CustomNodeInput,
  NodePlacement,
} from "@/features/roadmap/context/CustomRoadmapsContext";
import type { NodeIconKey, RoadmapNode } from "@/features/roadmap/data";
import {
  NODE_ICONS,
  NODE_ICON_OPTIONS,
} from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";

type PlacementMode = NodePlacement["mode"];

interface NodeFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  existingNodes: RoadmapNode[];
  editingNode?: RoadmapNode | null;
  onSubmit: (values: CustomNodeInput, placement: NodePlacement) => void;
}

function NodeFormContent({
  existingNodes,
  editingNode,
  onCancel,
  onSubmit,
}: {
  existingNodes: RoadmapNode[];
  editingNode: RoadmapNode | null;
  onCancel: () => void;
  onSubmit: (values: CustomNodeInput, placement: NodePlacement) => void;
}) {
  const orderedNodes = useMemo(
    () =>
      [...existingNodes]
        .filter((n) => !editingNode || n.id !== editingNode.id)
        .sort((a, b) => a.step - b.step),
    [existingNodes, editingNode]
  );

  const [title, setTitle] = useState(editingNode?.title ?? "");
  const [subtitle, setSubtitle] = useState(editingNode?.subtitle ?? "");
  const [description, setDescription] = useState(
    editingNode?.description ?? ""
  );
  const [iconKey, setIconKey] = useState<NodeIconKey>(
    editingNode?.iconKey ?? "typescript"
  );
  const [iconSearch, setIconSearch] = useState("");
  const [topics, setTopics] = useState<string[]>(editingNode?.topics ?? []);
  const [topicDraft, setTopicDraft] = useState("");

  const [placementMode, setPlacementMode] = useState<PlacementMode>(
    editingNode ? "keep" : "end"
  );
  const [targetNodeId, setTargetNodeId] = useState<string>(
    orderedNodes[orderedNodes.length - 1]?.id ?? ""
  );

  const filteredIcons = useMemo(() => {
    const q = iconSearch.trim().toLowerCase();
    if (!q) return NODE_ICON_OPTIONS;
    return NODE_ICON_OPTIONS.filter(
      (opt) =>
        opt.label.toLowerCase().includes(q) ||
        opt.key.toLowerCase().includes(q)
    );
  }, [iconSearch]);

  const selectedIconLabel =
    NODE_ICON_OPTIONS.find((opt) => opt.key === iconKey)?.label ?? iconKey;

  const handleAddTopic = () => {
    const trimmed = topicDraft.trim();
    if (!trimmed || topics.includes(trimmed)) return;
    setTopics((prev) => [...prev, trimmed]);
    setTopicDraft("");
  };

  const handleRemoveTopic = (topicToRemove: string) => {
    setTopics((prev) => prev.filter((t) => t !== topicToRemove));
  };

  const buildPlacement = (): NodePlacement => {
    if (
      (placementMode === "after" ||
        placementMode === "before" ||
        placementMode === "branch") &&
      targetNodeId
    ) {
      return { mode: placementMode, targetNodeId };
    }
    if (placementMode === "start") return { mode: "start" };
    if (placementMode === "keep") return { mode: "keep" };
    return { mode: "end" };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const pendingTopic = topicDraft.trim();
    const finalTopics =
      pendingTopic && !topics.includes(pendingTopic)
        ? [...topics, pendingTopic]
        : topics;

    onSubmit(
      {
        title: trimmedTitle,
        subtitle: subtitle.trim() || "Custom step",
        description: description.trim(),
        iconKey,
        topics: finalTopics,
      },
      buildPlacement()
    );
  };

  const placementOptions: { mode: PlacementMode; label: string }[] = editingNode
    ? [
        { mode: "keep", label: "Keep position" },
        { mode: "after", label: "Move after..." },
        { mode: "before", label: "Move before..." },
        { mode: "start", label: "Move to start" },
        { mode: "end", label: "Move to end" },
      ]
    : [
        { mode: "end", label: "At the end" },
        { mode: "after", label: "After a step" },
        { mode: "before", label: "Before a step" },
        { mode: "start", label: "At the start" },
        { mode: "branch", label: "Branch from" },
      ];

  const needsTargetNode =
    placementMode === "after" ||
    placementMode === "before" ||
    placementMode === "branch";

  return (
    <form onSubmit={handleSubmit}>
      <DialogHeader>
        <DialogTitle>
          {editingNode ? "Edit Step" : "Add Roadmap Step"}
        </DialogTitle>
        <DialogDescription>
          {editingNode
            ? "Update this step's details, checklist topics, or position."
            : "Add a technology or milestone and choose where it fits in your roadmap."}
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4 py-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="node-title"
              className="text-xs font-medium text-foreground"
            >
              Title
            </label>
            <Input
              id="node-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. TypeScript, FastAPI"
              maxLength={50}
              autoFocus
              required
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="node-subtitle"
              className="text-xs font-medium text-foreground"
            >
              Subtitle
            </label>
            <Input
              id="node-subtitle"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              placeholder="e.g. Type-safe JS"
              maxLength={50}
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="node-description"
            className="text-xs font-medium text-foreground"
          >
            Description
          </label>
          <Textarea
            id="node-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="What you want to learn or build in this step..."
            rows={2}
          />
        </div>

        {orderedNodes.length > 0 && (
          <div className="space-y-2 rounded-lg border border-border bg-muted/20 p-3">
            <span className="block text-xs font-medium text-foreground">
              Where should this step be placed?
            </span>
            <div className="flex flex-wrap gap-1.5">
              {placementOptions.map((option) => {
                const active = placementMode === option.mode;
                return (
                  <button
                    key={option.mode}
                    type="button"
                    onClick={() => setPlacementMode(option.mode)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                      active
                        ? "border-foreground bg-foreground text-background"
                        : "border-border bg-background text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                    )}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>

            {needsTargetNode && (
              <div className="pt-1">
                <label
                  htmlFor="node-target-step"
                  className="mb-1 block text-[11px] text-muted-foreground"
                >
                  {placementMode === "before"
                    ? "Place right before:"
                    : placementMode === "branch"
                      ? "Create a branch from:"
                      : "Place right after:"}
                </label>
                <select
                  id="node-target-step"
                  value={targetNodeId}
                  onChange={(e) => setTargetNodeId(e.target.value)}
                  className="flex h-9 w-full rounded-md border border-input bg-background px-2.5 text-xs text-foreground shadow-xs focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                  {orderedNodes.map((n) => (
                    <option key={n.id} value={n.id}>
                      Step {String(n.step).padStart(2, "0")} — {n.title}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-foreground">
              Icon{" "}
              <span className="font-normal text-muted-foreground">
                ({selectedIconLabel})
              </span>
            </span>
            <div className="relative w-44">
              <Search
                className="pointer-events-none absolute left-2 top-1/2 h-3 w-3 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                value={iconSearch}
                onChange={(e) => setIconSearch(e.target.value)}
                placeholder="Search e.g. fastapi"
                className="h-7 pl-6 text-xs"
              />
            </div>
          </div>

          <div className="grid max-h-36 grid-cols-8 gap-1.5 overflow-y-auto rounded-lg border border-border p-2 sm:grid-cols-9">
            {filteredIcons.map((option) => {
              const Icon = NODE_ICONS[option.key];
              const selected = iconKey === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setIconKey(option.key)}
                  title={option.label}
                  aria-label={`Select ${option.label} icon`}
                  className={cn(
                    "flex h-8 w-full cursor-pointer items-center justify-center rounded-md border transition-colors",
                    selected
                      ? "border-foreground bg-foreground text-background"
                      : "border-border bg-card text-muted-foreground hover:border-foreground/30 hover:text-foreground"
                  )}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </button>
              );
            })}
            {filteredIcons.length === 0 && (
              <p className="col-span-full py-3 text-center text-xs text-muted-foreground">
                No icons match &ldquo;{iconSearch}&rdquo;
              </p>
            )}
          </div>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="node-topic-input"
            className="text-xs font-medium text-foreground"
          >
            Topics / Checklist (optional)
          </label>
          <div className="flex gap-2">
            <Input
              id="node-topic-input"
              value={topicDraft}
              onChange={(e) => setTopicDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddTopic();
                }
              }}
              placeholder="Add a subtopic and press Enter"
            />
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleAddTopic}
              className="shrink-0"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add
            </Button>
          </div>
          {topics.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {topics.map((topic) => (
                <span
                  key={topic}
                  className="inline-flex items-center gap-1 rounded-md border border-border bg-muted/40 px-2 py-1 text-xs"
                >
                  {topic}
                  <button
                    type="button"
                    onClick={() => handleRemoveTopic(topic)}
                    aria-label={`Remove ${topic}`}
                    className="cursor-pointer text-muted-foreground hover:text-foreground"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      <DialogFooter>
        <Button type="button" variant="ghost" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" disabled={!title.trim()}>
          {editingNode ? "Save Step" : "Add Step"}
        </Button>
      </DialogFooter>
    </form>
  );
}

export function NodeFormDialog({
  open,
  onOpenChange,
  existingNodes,
  editingNode = null,
  onSubmit,
}: NodeFormDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        {open && (
          <NodeFormContent
            key={editingNode ? editingNode.id : "new"}
            existingNodes={existingNodes}
            editingNode={editingNode}
            onCancel={() => onOpenChange(false)}
            onSubmit={(values, placement) => {
              onSubmit(values, placement);
              onOpenChange(false);
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
