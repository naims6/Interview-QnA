"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Circle,
  Pencil,
  Trash2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { RoadmapNode } from "@/features/roadmap/data/types";
import { NODE_ICONS } from "@/features/roadmap/lib/node-theme";
import { cn } from "@/lib/utils";

interface TechLearnCardProps {
  node: RoadmapNode;
  learnedCount: number;
  totalTopics: number;
  isTopicLearned: (nodeId: string, topic: string) => boolean;
  onToggleTopic: (nodeId: string, topic: string) => void;
  onToggleNode: (node: RoadmapNode) => void;
  onEditNode?: (node: RoadmapNode) => void;
  onDeleteNode?: (node: RoadmapNode) => void;
}

export function TechLearnCard({
  node,
  learnedCount,
  totalTopics,
  isTopicLearned,
  onToggleTopic,
  onToggleNode,
  onEditNode,
  onDeleteNode,
}: TechLearnCardProps) {
  const [isOpen, setIsOpen] = useState(true);
  const Icon = NODE_ICONS[node.iconKey];
  const stepLabel = String(node.step).padStart(2, "0");
  const isComplete = totalTopics > 0 && learnedCount === totalTopics;

  const detailByTitle = new Map(
    (node.topicDetails ?? []).map((item) => [item.title, item])
  );

  return (
    <article
      className={cn(
        "overflow-hidden rounded-2xl border bg-card transition-colors",
        isComplete
          ? "border-emerald-500/45 bg-emerald-500/[0.02]"
          : "border-border"
      )}
    >
      {/* Collapsible Card Header */}
      <div className="flex items-center justify-between gap-2 p-4 sm:p-5">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="flex min-w-0 flex-1 cursor-pointer items-center gap-3 text-left sm:gap-3.5"
        >
          <div
            className={cn(
              "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors",
              isComplete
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
                  isComplete
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-muted-foreground"
                )}
              >
                · {learnedCount}/{totalTopics}
              </span>
            </div>
            <h2 className="truncate text-base font-semibold tracking-tight text-foreground sm:text-lg">
              {node.title}
            </h2>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-1">
          {onEditNode && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label={`Edit ${node.title}`}
              onClick={() => onEditNode(node)}
              className="h-8 w-8 cursor-pointer text-muted-foreground hover:text-foreground"
            >
              <Pencil className="h-3.5 w-3.5" />
            </Button>
          )}
          {onDeleteNode && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label={`Delete ${node.title}`}
              onClick={() => onDeleteNode(node)}
              className="h-8 w-8 cursor-pointer text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          )}
          <Button
            type="button"
            size="xs"
            variant={isComplete ? "outline" : "secondary"}
            onClick={() => onToggleNode(node)}
            className={cn(
              "h-8 cursor-pointer px-2.5 text-xs sm:px-3",
              isComplete &&
                "border-emerald-500/40 bg-emerald-500/10 text-emerald-700 hover:bg-emerald-500/20 dark:text-emerald-300"
            )}
          >
            <Check className="h-3.5 w-3.5 sm:mr-1" aria-hidden="true" />
            <span className="hidden sm:inline">
              {isComplete ? "Completed" : "Mark All"}
            </span>
          </Button>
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
        <div className="border-t border-border/70 px-4 pb-4 pt-3.5 sm:px-5 sm:pb-5 sm:pt-4">
          {node.topics.length > 0 && (
            <div className="space-y-2">
              {node.topics.map((topic) => {
                const checked = isTopicLearned(node.id, topic);
                const detail = detailByTitle.get(topic);
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => onToggleTopic(node.id, topic)}
                    aria-pressed={checked}
                    className={cn(
                      "flex w-full cursor-pointer items-start gap-3 rounded-xl border px-3.5 py-3 text-left transition-colors",
                      checked
                        ? "border-emerald-500/40 bg-emerald-500/[0.06] dark:bg-emerald-500/[0.08]"
                        : "border-border/70 bg-background/60 hover:border-foreground/25 hover:bg-muted/40"
                    )}
                  >
                    {checked ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                        aria-hidden="true"
                      />
                    ) : (
                      <Circle
                        className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/45"
                        aria-hidden="true"
                      />
                    )}

                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-medium text-foreground">
                        {topic}
                      </div>
                      {detail?.details && (
                        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                          {detail.details}
                        </p>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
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
