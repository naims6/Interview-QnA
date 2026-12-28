"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { Footer } from "@/components/Footer";
import { AmbientFluidCanvas } from "@/components/home/AmbientFluidCanvas";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { StoriesHeader } from "@/features/stories/components/StoriesHeader";
import { StoryCard } from "@/features/stories/components/StoryCard";
import { STORY_CATEGORIES, TECH_STORIES } from "@/features/stories/data/seed";
import type { StoryCategory } from "@/features/stories/data/types";
import { cn } from "@/lib/utils";

type CategoryFilter = "All" | StoryCategory;

export function StoriesHub() {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("All");
  const [isCardHovered, setIsCardHovered] = useState(false);

  const filteredStories = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return TECH_STORIES.filter((story) => {
      if (categoryFilter !== "All" && story.category !== categoryFilter) {
        return false;
      }
      if (!query) return true;

      return (
        story.name.toLowerCase().includes(query) ||
        story.creators.some((c) => c.toLowerCase().includes(query)) ||
        String(story.year).includes(query)
      );
    });
  }, [categoryFilter, searchQuery]);

  const hasFilters = Boolean(searchQuery.trim()) || categoryFilter !== "All";

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-hidden text-foreground">
      <AmbientFluidCanvas isFocused={isCardHovered} />

      <div className="relative z-10 flex min-h-dvh flex-col">
        <StoriesHeader maxWidthClass="max-w-7xl" />

        <main className="mx-auto w-full max-w-7xl flex-1 px-5 py-8 sm:px-8 sm:py-10">
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
              Story Behind Tech
            </h1>

            <div className="relative w-full sm:max-w-xs">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tech, creator, or year..."
                className="border-border/75 bg-card/80 pl-9 pr-8 backdrop-blur-md dark:border-border/70 dark:bg-card/75"
                aria-label="Search technologies"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer text-muted-foreground hover:text-foreground"
                  aria-label="Clear search"
                >
                  <X className="size-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mb-7 flex flex-wrap items-center gap-1.5">
            {(["All", ...STORY_CATEGORIES] as CategoryFilter[]).map(
              (category) => {
                const active = categoryFilter === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setCategoryFilter(category)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                      active
                        ? "border-primary bg-primary text-primary-foreground shadow-xs"
                        : "border-border/75 bg-card/80 text-muted-foreground backdrop-blur-md hover:border-primary/40 hover:bg-card/95 hover:text-foreground dark:border-border/70 dark:bg-card/75 dark:hover:bg-card/90"
                    )}
                  >
                    {category}
                  </button>
                );
              }
            )}
          </div>

          {/* Grid */}
          {filteredStories.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border/80 bg-card/70 px-6 py-12 text-center backdrop-blur-md dark:border-border/70 dark:bg-card/65">
              <p className="font-serif text-base font-semibold text-foreground">
                No matching technologies found
              </p>
              {hasFilters && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="mt-4 cursor-pointer"
                  onClick={() => {
                    setSearchQuery("");
                    setCategoryFilter("All");
                  }}
                >
                  Reset filters
                </Button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {filteredStories.map((story) => (
                <StoryCard
                  key={story.slug}
                  story={story}
                  onHoverChange={setIsCardHovered}
                />
              ))}
            </div>
          )}
        </main>

        <Footer maxWidthClass="max-w-7xl" />
      </div>
    </div>
  );
}
