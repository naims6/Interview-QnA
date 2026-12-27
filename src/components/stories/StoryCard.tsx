"use client";

import Link from "next/link";
import { Eye, Heart, MessageSquare } from "lucide-react";
import type { TechStory } from "@/data/stories/types";
import { useStoryEngagement } from "@/hooks/useStoryEngagement";
import { cn } from "@/lib/utils";

interface StoryCardProps {
  story: TechStory;
}

export function StoryCard({ story }: StoryCardProps) {
  const isPublished = story.status === "published";
  const { views, loves, isLoved, comments } = useStoryEngagement(
    story.slug,
    false
  );

  return (
    <Link
      href={`/stories/${story.slug}`}
      className={cn(
        "group flex flex-col justify-between rounded-lg border border-border bg-card px-4 py-3.5 transition-all",
        isPublished
          ? "hover:border-primary/40 hover:shadow-sm"
          : "opacity-80 hover:border-border hover:opacity-100"
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-serif text-base font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
          {story.name}
        </h2>

        <span className="shrink-0 rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-foreground">
          {story.year}
        </span>
      </div>

      <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-border/70 pt-2.5 text-[11px] text-muted-foreground">
        <span className="truncate">{story.creators.join(", ")}</span>

        {isPublished ? (
          <div className="flex shrink-0 items-center gap-2.5">
            <span className="inline-flex items-center gap-1" title="Views">
              <Eye className="size-3" />
              {views.toLocaleString()}
            </span>
            <span
              className={cn(
                "inline-flex items-center gap-1",
                isLoved && "text-rose-500"
              )}
              title="Loves"
            >
              <Heart className={cn("size-3", isLoved && "fill-current")} />
              {loves}
            </span>
            <span className="inline-flex items-center gap-1" title="Comments">
              <MessageSquare className="size-3" />
              {comments.length}
            </span>
          </div>
        ) : (
          <span className="shrink-0">Story is coming soon</span>
        )}
      </div>
    </Link>
  );
}
