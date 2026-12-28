"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { RoadmapNode } from "@/features/roadmap/data/types";
import { NODE_ICONS } from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";

interface NodeDetailDialogProps {
  node: RoadmapNode | null;
  learnedCount: number;
  isTopicLearned: (nodeId: string, topic: string) => boolean;
  isAuthenticated: boolean;
  onClose: () => void;
  onToggleTopic: (nodeId: string, topic: string) => void;
  onToggleNode: (node: RoadmapNode) => void;
  onEditNode?: (node: RoadmapNode) => void;
  onDeleteNode?: (node: RoadmapNode) => void;
}

export function NodeDetailDialog({
  node,
  learnedCount,
  isTopicLearned,
  isAuthenticated,
  onClose,
  onToggleTopic,
  onToggleNode,
  onEditNode,
  onDeleteNode,
}: NodeDetailDialogProps) {
  if (!node) return null;

  const Icon = NODE_ICONS[node.iconKey];
  const stepLabel = String(node.step).padStart(2, "0");
  const hasTopics = node.topics.length > 0;
  const total = hasTopics ? node.topics.length : 1;
  const isComplete = learnedCount === total;

  return (
    <Dialog open={Boolean(node)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <div className="flex items-center justify-between gap-3 pr-6">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border",
                  isComplete
                    ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "border-border bg-muted/60 text-foreground"
                )}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Step {stepLabel} · {learnedCount}/{total}
                </span>
                <DialogTitle className="text-lg leading-tight">
                  {node.title}
                </DialogTitle>
              </div>
            </div>
          </div>
          <DialogDescription className="pt-2 text-sm leading-relaxed text-muted-foreground">
            {node.description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 py-1">
          {node.topics.map((topic) => {
            const checked = isTopicLearned(node.id, topic);
            return (
              <button
                key={topic}
                type="button"
                onClick={() => onToggleTopic(node.id, topic)}
                aria-pressed={checked}
                className={cn(
                  "flex w-full cursor-pointer items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-sm transition-colors",
                  checked
                    ? "border-emerald-500/40 bg-emerald-500/[0.06] text-foreground"
                    : "border-border/70 bg-muted/25 text-foreground hover:border-foreground/25 hover:bg-muted/50"
                )}
              >
                {checked ? (
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-emerald-500"
                    aria-hidden="true"
                  />
                ) : (
                  <Circle
                    className="h-4 w-4 shrink-0 text-muted-foreground/45"
                    aria-hidden="true"
                  />
                )}
                <span className={cn(checked && "font-medium")}>{topic}</span>
              </button>
            );
          })}
        </div>

        <DialogFooter className="flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {node.qnaHref && (
              <Button asChild variant="outline" size="sm" className="w-full sm:w-auto">
                <Link href={node.qnaHref}>
                  Practice Q&amp;A
                  <ArrowUpRight className="ml-1.5 h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Button>
            )}
            {onEditNode && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => {
                  onClose();
                  onEditNode(node);
                }}
                className="cursor-pointer"
              >
                <Pencil className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Edit
              </Button>
            )}
            {onDeleteNode && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  onDeleteNode(node);
                  onClose();
                }}
                className="cursor-pointer text-destructive hover:bg-destructive/10 hover:text-destructive"
              >
                <Trash2 className="mr-1.5 h-3.5 w-3.5" aria-hidden="true" />
                Delete
              </Button>
            )}
          </div>

          <Button
            type="button"
            onClick={() => onToggleNode(node)}
            variant={isComplete ? "outline" : "default"}
            className={cn(
              "w-full cursor-pointer sm:w-auto",
              isComplete &&
                "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
            )}
          >
            <Check className="mr-1.5 h-4 w-4" aria-hidden="true" />
            {!isAuthenticated
              ? "Sign in to Save"
              : isComplete
                ? hasTopics
                  ? "All Learned"
                  : "Learned"
                : hasTopics
                  ? "Mark All Learned"
                  : "Mark Learned"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
