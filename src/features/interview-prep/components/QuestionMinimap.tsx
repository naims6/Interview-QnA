"use client";

import { useEffect, useRef } from "react";
import { Check, PanelRightClose, PanelRightOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  QuestionItem,
  stripQuestionPrefix,
} from "@/features/interview-prep/data";
import { cn } from "@/lib/utils";

interface QuestionMinimapProps {
  questions: QuestionItem[];
  startNumber: number;
  activeId: string | null;
  isRead: (id: string) => boolean;
  isAuthenticated: boolean;
  onSelectQuestion: (id: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

export function QuestionMinimap({
  questions,
  startNumber,
  activeId,
  isRead,
  isAuthenticated,
  onSelectQuestion,
  isCollapsed,
  onToggleCollapse,
}: QuestionMinimapProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Map<string, HTMLAnchorElement>>(new Map());

  const activeIndex = activeId
    ? questions.findIndex((q) => q.id === activeId)
    : 0;
  const displayIndex = activeIndex >= 0 ? activeIndex : 0;
  const readCount = isAuthenticated
    ? questions.filter((q) => isRead(q.id)).length
    : 0;

  // Keep the active item visible inside the minimap scroll container without scrolling the page.
  useEffect(() => {
    if (isCollapsed || !activeId) return;
    const container = listRef.current;
    const itemEl = itemRefs.current.get(activeId);
    if (!container || !itemEl) return;

    const itemTop = itemEl.offsetTop;
    const itemBottom = itemTop + itemEl.offsetHeight;
    const viewTop = container.scrollTop;
    const viewBottom = viewTop + container.clientHeight;

    if (itemTop < viewTop + 8) {
      container.scrollTo({ top: Math.max(0, itemTop - 8), behavior: "smooth" });
    } else if (itemBottom > viewBottom - 8) {
      container.scrollTo({
        top: itemBottom - container.clientHeight + 8,
        behavior: "smooth",
      });
    }
  }, [activeId, isCollapsed]);

  if (questions.length === 0) return null;

  if (isCollapsed) {
    const progressPercent = isAuthenticated
      ? Math.round((readCount / questions.length) * 100)
      : Math.round(((displayIndex + 1) / questions.length) * 100);

    return (
      <aside
        aria-label="Question minimap"
        className="hidden xl:flex xl:w-10 xl:shrink-0 sticky top-20 flex-col items-center gap-2.5 rounded-lg border border-border bg-card p-1.5 shadow-xs"
      >
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={onToggleCollapse}
          aria-label="Expand question minimap"
          aria-expanded={false}
          title="Expand question minimap"
          className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <PanelRightOpen className="h-4 w-4" aria-hidden="true" />
        </Button>

        <span
          className="rounded bg-primary/10 px-1 py-0.5 font-mono text-[10px] font-semibold text-primary"
          title={`Current: Q${startNumber + displayIndex}`}
        >
          Q{startNumber + displayIndex}
        </span>

        <div
          className="h-16 w-1.5 overflow-hidden rounded-full bg-muted"
          title={
            isAuthenticated
              ? `${readCount}/${questions.length} read`
              : `${displayIndex + 1}/${questions.length}`
          }
          aria-hidden="true"
        >
          <div
            className={cn(
              "w-full rounded-full transition-all duration-300",
              isAuthenticated && readCount === questions.length
                ? "bg-emerald-500"
                : "bg-primary"
            )}
            style={{ height: `${progressPercent}%` }}
          />
        </div>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Question minimap"
      className="hidden xl:flex xl:w-60 xl:shrink-0 xl:flex-col sticky top-20 max-h-[calc(100dvh-6.5rem)] rounded-lg border border-border bg-card shadow-xs"
    >
      <div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
            On this page
          </span>
          {isAuthenticated && (
            <span className="rounded-full bg-muted px-1.5 py-0.5 font-mono text-[10px] font-medium text-muted-foreground">
              {readCount}/{questions.length}
            </span>
          )}
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          onClick={onToggleCollapse}
          aria-label="Collapse question minimap"
          aria-expanded={true}
          title="Collapse question minimap"
          className="h-6 w-6 shrink-0 text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <PanelRightClose className="h-3.5 w-3.5" aria-hidden="true" />
        </Button>
      </div>

      <div
        ref={listRef}
        className="flex-1 overflow-y-auto p-1.5 space-y-0.5"
      >
        {questions.map((item, index) => {
          const isActive = item.id === (activeId ?? questions[0]?.id);
          const questionRead = isAuthenticated && isRead(item.id);
          const qNumber = `Q${startNumber + index}`;

          return (
            <a
              key={item.id}
              ref={(el) => {
                if (el) {
                  itemRefs.current.set(item.id, el);
                } else {
                  itemRefs.current.delete(item.id);
                }
              }}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                onSelectQuestion(item.id);
              }}
              aria-current={isActive ? "location" : undefined}
              className={cn(
                "group flex items-start gap-2 rounded-md border-l-2 px-2 py-1.5 text-xs transition-colors",
                isActive
                  ? "border-primary bg-primary/10 text-foreground font-medium"
                  : "border-transparent text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              )}
            >
              <span
                className={cn(
                  "mt-0.5 shrink-0 rounded px-1 py-0.5 font-mono text-[10px] font-semibold leading-none",
                  questionRead
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : isActive
                      ? "bg-primary/15 text-primary"
                      : "bg-muted text-muted-foreground group-hover:text-foreground"
                )}
              >
                {qNumber}
              </span>
              <span className="min-w-0 flex-1 line-clamp-2 leading-snug">
                {stripQuestionPrefix(item.question)}
              </span>
              {questionRead && (
                <Check
                  className="mt-0.5 h-3 w-3 shrink-0 text-emerald-500"
                  aria-hidden="true"
                />
              )}
            </a>
          );
        })}
      </div>
    </aside>
  );
}
