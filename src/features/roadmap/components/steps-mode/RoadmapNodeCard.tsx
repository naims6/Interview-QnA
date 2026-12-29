"use client";

import { Check } from "lucide-react";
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
  onSelect: (node: RoadmapNode) => void;
  onToggleNode: (node: RoadmapNode) => void;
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
  onSelect,
  onToggleNode,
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
        isComplete &&
          "border-emerald-500/55 bg-emerald-500/[0.05] dark:bg-emerald-500/[0.08]",
        isPartial && "border-foreground/25",
        !isComplete &&
          !isPartial &&
          "border-border hover:border-foreground/30 hover:shadow-sm",
        className
      )}
    >
      {/* Left input port */}
      {hasIncoming && (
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

      {/* Right output port */}
      {hasOutgoing && (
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
            {node.title}
          </h3>
          <p className="mt-0.5 truncate text-[11px] text-muted-foreground">
            {node.subtitle}
          </p>
        </div>
      </div>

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
    </div>
  );
}
