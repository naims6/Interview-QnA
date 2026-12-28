"use client";

import Link from "next/link";
import type { TechStory } from "@/features/stories/data/types";
import { cn } from "@/lib/utils";

interface StoryCardProps {
  story: TechStory;
  onHoverChange?: (hovered: boolean) => void;
}

export function StoryCard({ story, onHoverChange }: StoryCardProps) {
  const isPublished = story.status === "published";

  return (
    <Link
      href={`/stories/${story.slug}`}
      onMouseEnter={() => onHoverChange?.(true)}
      onMouseLeave={() => onHoverChange?.(false)}
      onFocus={() => onHoverChange?.(true)}
      onBlur={() => onHoverChange?.(false)}
      className={cn(
        "group flex flex-col justify-between rounded-xl border border-border/75 bg-card/80 px-4 py-3.5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] backdrop-blur-md transition-all duration-150 dark:border-border/70 dark:bg-card/75 dark:shadow-[0_1px_3px_rgba(0,0,0,0.25)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        isPublished
          ? "hover:-translate-y-0.5 hover:border-primary/35 hover:bg-card/95 hover:shadow-[0_8px_24px_-14px_rgba(15,23,42,0.16)] dark:hover:border-primary/40 dark:hover:bg-card/90 dark:hover:shadow-[0_8px_24px_-14px_rgba(0,0,0,0.55)]"
          : "opacity-80 hover:border-border hover:bg-card/90 hover:opacity-100"
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <h2 className="font-serif text-[15px] font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
          {story.name}
        </h2>

        <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
          {story.year}
        </span>
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-2 text-xs text-muted-foreground">
        <span className="truncate">{story.creators.join(", ")}</span>

        {!isPublished && (
          <span className="shrink-0 rounded-full border border-border bg-muted/50 px-2 py-0.5 text-[10px] font-medium text-muted-foreground">
            Coming soon
          </span>
        )}
      </div>
    </Link>
  );
}
