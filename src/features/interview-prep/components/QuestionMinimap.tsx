"use client";

import { useEffect, useRef } from "react";
import {
  AlignLeft,
  Check,
  PanelRightClose,
  PanelRightOpen,
} from "lucide-react";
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
        className="hidden xl:flex xl:w-9 xl:shrink-0 sticky top-24 flex-col items-center gap-2.5 pt-1"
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
          className="font-mono text-[10px] font-semibold text-primary"
          title={`Current: Q${startNumber + displayIndex}`}
        >
          Q{startNumber + displayIndex}
        </span>

        <div
          className="h-16 w-1 overflow-hidden rounded-full bg-border"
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
      className="hidden xl:flex xl:w-56 xl:shrink-0 xl:flex-col sticky top-24 max-h-[calc(100dvh-7.5rem)] pt-1"
    >
      <div className="mb-3 flex items-center justify-between gap-2 pr-1">
        <div className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
          <AlignLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="text-xs font-medium text-foreground/90">
            On this page
          </span>
          {isAuthenticated && (
            <span className="ml-0.5 font-mono text-[10px] text-muted-foreground">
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
        className="relative flex-1 overflow-y-auto border-l border-border space-y-0.5"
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
                "group -ml-px flex items-start gap-2 border-l-2 py-1.5 pl-3 pr-1 text-[12.5px] leading-snug transition-colors",
                isActive
                  ? "border-primary text-primary font-medium"
                  : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
              )}
            >
              <span
                className={cn(
                  "mt-0.5 shrink-0 font-mono text-[10.5px] font-semibold leading-none",
                  questionRead
                    ? "text-emerald-600 dark:text-emerald-400"
                    : isActive
                      ? "text-primary"
                      : "text-muted-foreground/80 group-hover:text-foreground"
                )}
              >
                {qNumber}
              </span>
              <span className="min-w-0 flex-1 line-clamp-2">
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
