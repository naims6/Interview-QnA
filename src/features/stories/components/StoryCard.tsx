"use client";

import Link from "next/link";
import type { TechStory } from "@/features/stories/data/types";
import { cn } from "@/lib/utils";

interface StoryCardProps {
  story: TechStory;
}

export function StoryCard({ story }: StoryCardProps) {
  const isPublished = story.status === "published";

  return (
    <Link
      href={`/stories/${story.slug}`}
      className={cn(
        "group flex flex-col justify-between rounded-lg border border-border bg-card px-4 py-3.5 transition-all",
        isPublished
          ? "hover:border-primary/40 hover:shadow-sm"
          : "opacity-75 hover:border-border hover:opacity-100"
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
