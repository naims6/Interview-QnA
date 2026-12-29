"use client";

import { Check, Pencil, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RoadmapNode } from "@/features/roadmap/data/types";
import { NODE_ICONS } from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";

interface RoadmapNodeCardProps {
  node: RoadmapNode;
  learnedCount: number;
  totalTopics: number;
  hasIncoming: boolean;
  hasOutgoing: boolean;
  isEditMode?: boolean;
  isSelected?: boolean;
  onSelect: (node: RoadmapNode) => void;
  onToggleNode: (node: RoadmapNode) => void;
  onInsertBefore?: (node: RoadmapNode) => void;
  onInsertAfter?: (node: RoadmapNode) => void;
  onInsertBranch?: (node: RoadmapNode) => void;
  className?: string;
}

/**
 * Clean n8n-inspired workflow node with step number, icon,
 * partial/full topic progress, connection ports, and toggle.
 */
export function RoadmapNodeCard({
  node,
  learnedCount,
  totalTopics,
  hasIncoming,
  hasOutgoing,
  isEditMode = false,
  isSelected = false,
  onSelect,
  onToggleNode,
  onInsertBefore,
  onInsertAfter,
  onInsertBranch,
  className,
}: RoadmapNodeCardProps) {
  const Icon = NODE_ICONS[node.iconKey];
  const stepLabel = String(node.step).padStart(2, "0");
  const isComplete = totalTopics > 0 && learnedCount === totalTopics;
  const isPartial = learnedCount > 0 && !isComplete;

  return (
    <div
      role="button"
      tabIndex={0}
      data-roadmap-node="true"
      onClick={() => onSelect(node)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(node);
        }
      }}
      className={cn(
        "group relative flex h-full w-full cursor-pointer items-center justify-between gap-2 rounded-xl border bg-card px-3.5 py-3 text-left shadow-xs transition-all duration-150 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        !isEditMode &&
          isComplete &&
          "border-emerald-500/55 bg-emerald-500/[0.05] dark:bg-emerald-500/[0.08]",
        !isEditMode && isPartial && "border-foreground/25",
        !isEditMode &&
          !isComplete &&
          !isPartial &&
          "border-border hover:border-foreground/30 hover:shadow-sm",
        isEditMode &&
          (isSelected
            ? "border-foreground ring-2 ring-foreground/25 shadow-md"
            : "border-border hover:border-foreground/40 hover:shadow-sm"),
        className
      )}
    >
      {/* Contextual Edit Mode + Ports */}
      {isEditMode && onInsertBefore && (
        <button
          type="button"
          title="Insert step before"
          aria-label={`Insert step before ${node.title || "step"}`}
          onClick={(e) => {
            e.stopPropagation();
            onInsertBefore(node);
          }}
          className={cn(
            "absolute -left-3 top-1/2 z-20 hidden h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition-all hover:scale-110 hover:border-foreground hover:bg-foreground hover:text-background md:flex",
            isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      )}

      {isEditMode && onInsertAfter && (
        <button
          type="button"
          title="Insert next step"
          aria-label={`Insert step after ${node.title || "step"}`}
          onClick={(e) => {
            e.stopPropagation();
            onInsertAfter(node);
          }}
          className={cn(
            "absolute -right-3 top-1/2 z-20 hidden h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition-all hover:scale-110 hover:border-foreground hover:bg-foreground hover:text-background md:flex",
            isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      )}

      {isEditMode && onInsertBranch && (
        <button
          type="button"
          title="Add parallel branch"
          aria-label={`Add branch from ${node.title || "step"}`}
          onClick={(e) => {
            e.stopPropagation();
            onInsertBranch(node);
          }}
          className={cn(
            "absolute -bottom-3 left-1/2 z-20 hidden h-6 w-6 -translate-x-1/2 cursor-pointer items-center justify-center rounded-full border border-border bg-background text-muted-foreground shadow-sm transition-all hover:scale-110 hover:border-foreground hover:bg-foreground hover:text-background md:flex",
            isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
          )}
        >
          <Plus className="h-3.5 w-3.5" />
        </button>
      )}

      {/* Left input port (Learn mode) */}
      {!isEditMode && hasIncoming && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute -left-[6px] top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 bg-background transition-colors md:block",
            isComplete
              ? "border-emerald-500 bg-emerald-500"
              : "border-muted-foreground/45 group-hover:border-foreground/65"
          )}
        />
      )}

      {/* Right output port (Learn mode) */}
      {!isEditMode && hasOutgoing && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute -right-[6px] top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full border-2 bg-background transition-colors md:block",
            isComplete
              ? "border-emerald-500 bg-emerald-500"
              : "border-muted-foreground/45 group-hover:border-foreground/65"
          )}
        />
      )}

      <div className="flex min-w-0 items-center gap-2.5">
        <div
          className={cn(
            "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors",
            isComplete
              ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
              : "border-border/80 bg-muted/60 text-foreground/80"
          )}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-semibold tabular-nums text-muted-foreground">
              {stepLabel}
            </span>
            {totalTopics > 0 && (
              <span
                className={cn(
                  "text-[10px] tabular-nums",
                  isComplete
                    ? "font-medium text-emerald-600 dark:text-emerald-400"
                    : "text-muted-foreground/70"
                )}
              >
                · {learnedCount}/{totalTopics}
              </span>
            )}
          </div>
          <h3 className="truncate text-sm font-semibold leading-tight text-foreground">
            {node.title.trim() || "Untitled Step"}
          </h3>
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
            {node.subtitle.trim() || (isEditMode ? "Click to edit" : "")}
          </p>
        </div>
      </div>

      {isEditMode ? (
        <span
          aria-hidden="true"
          className={cn(
            "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors",
            isSelected
              ? "border-foreground bg-foreground text-background"
              : "border-border/70 bg-muted/40 text-muted-foreground group-hover:border-foreground/30 group-hover:text-foreground"
          )}
        >
          <Pencil className="h-3 w-3" />
        </span>
      ) : (
        <Button
          type="button"
          variant="outline"
          size="icon-xs"
          onClick={(e) => {
            e.stopPropagation();
            onToggleNode(node);
          }}
          aria-pressed={isComplete}
          aria-label={
            isComplete
              ? `Unmark ${node.title} as learned`
              : `Mark all of ${node.title} as learned`
          }
          title={isComplete ? "Learned (click to undo)" : "Mark all as learned"}
          className={cn(
            "h-6 w-6 shrink-0 cursor-pointer rounded-full shadow-none",
            isComplete
              ? "border-emerald-500/50 bg-emerald-500 text-white hover:bg-emerald-600 hover:text-white"
              : "border-border bg-background text-muted-foreground/45 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400"
          )}
        >
          <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
        </Button>
      )}
    </div>
  );
}
