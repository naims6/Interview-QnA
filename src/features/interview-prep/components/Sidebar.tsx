"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Layers,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAuth } from "@/features/auth/context/AuthContext";
import { useReadProgress } from "@/features/interview-prep/context/ReadProgressContext";
import {
  CAREER_TRACKS,
  CareerTrackId,
  getTopicsForTrack,
  getTrackForPath,
} from "@/features/interview-prep/data";
import { getTopicProgress } from "@/features/interview-prep/data/progress";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isOpen: boolean;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
  onExpand?: () => void;
  onClose: () => void;
}

function TopicProgressRing({
  percentage,
  read,
  total,
}: {
  percentage: number;
  read: number;
  total: number;
}) {
  const radius = 6.5;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;
  const isComplete = total > 0 && read === total;

  return (
    <span
      className="inline-flex shrink-0 items-center justify-center"
      title={`${read}/${total} read (${percentage}%)`}
      aria-label={`${percentage}% read`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 18 18"
        className="-rotate-90"
        aria-hidden="true"
      >
        <circle
          cx="9"
          cy="9"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.25"
          className="text-muted-foreground/25"
        />
        {percentage > 0 && (
          <circle
            cx="9"
            cy="9"
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth="2.25"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className={cn(
              "transition-all duration-300",
              isComplete
                ? "text-emerald-500"
                : "text-primary"
            )}
          />
        )}
      </svg>
    </span>
  );
}

export function Sidebar({
  isOpen,
  isCollapsed = false,
  onToggleCollapse,
  onExpand,
  onClose,
}: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const { readIds } = useReadProgress();
  const [query, setQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  const track = getTrackForPath(pathname);
  const trackTopics = getTopicsForTrack(track);
  const normalizedQuery = query.trim().toLowerCase();

  const filteredTopics = trackTopics.filter((topic) => {
    if (!normalizedQuery) return true;
    const matchesTopic =
      topic.name.toLowerCase().includes(normalizedQuery) ||
      topic.slug.toLowerCase().includes(normalizedQuery) ||
      topic.aliases.some((alias) => alias.includes(normalizedQuery));
    const matchesSection = topic.sections?.some((section) =>
      section.name.toLowerCase().includes(normalizedQuery)
    );
    return matchesTopic || Boolean(matchesSection);
  });

  const trackHomeHref = `/${track}`;
  const isOverviewActive = pathname === trackHomeHref;

  const handleCollapsedSearchClick = () => {
    onExpand?.();
    setTimeout(() => {
      searchInputRef.current?.focus();
    }, 180);
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {isCollapsed && (
        <div className="fixed left-4 top-[69px] z-20 hidden items-center gap-1 rounded-lg border border-border bg-card/95 p-1 shadow-xs backdrop-blur-xs sm:left-6 md:inline-flex min-[1440px]:left-[calc((100vw-1440px)/2+1.5rem)]">
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <PanelLeftOpen className="h-4 w-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            onClick={handleCollapsedSearchClick}
            aria-label="Search technologies"
            title="Search technologies"
            className="h-7 w-7 text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <Search className="h-4 w-4" />
          </Button>
        </div>
      )}

      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col overflow-x-hidden border-r border-border bg-card transition-transform duration-200 ease-in-out md:static md:z-auto md:sticky md:top-[57px] md:h-[calc(100dvh-57px)] md:shrink-0 md:translate-x-0 md:transition-[width] md:duration-200 md:ease-in-out",
          isOpen ? "translate-x-0" : "-translate-x-full",
          isCollapsed
            ? "overflow-y-hidden md:w-0 md:border-r-0"
            : "overflow-y-auto md:w-[260px] lg:w-[280px]"
        )}
      >

        {/* Expanded Sidebar Content */}
        <div
          aria-hidden={isCollapsed}
          className={cn(
            "flex min-w-[260px] flex-1 flex-col transition-opacity duration-150 lg:min-w-[280px]",
            isCollapsed && "md:pointer-events-none md:opacity-0"
          )}
        >
          {/* Sidebar Top Row: Career Track + Collapse/Close Button */}
          <div className="flex items-center justify-between border-b border-border px-4 py-3">
            <span className="font-serif text-sm font-bold tracking-tight text-foreground">
              Career Track
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="hidden text-muted-foreground hover:text-foreground md:inline-flex cursor-pointer"
            >
              <PanelLeftClose className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={onClose}
              aria-label="Close topics menu"
              className="text-muted-foreground hover:text-foreground md:hidden cursor-pointer"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          {/* Track Selector & Topic Search */}
          <div className="space-y-2.5 border-b border-border px-4 py-3.5">
            <div className="relative">
              <Layers
                className="pointer-events-none absolute top-1/2 left-3 z-10 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Select
                value={track}
                onValueChange={(value) => {
                  const nextTrack = value as CareerTrackId;
                  setQuery("");
                  router.push(`/${nextTrack}`);
                  onClose();
                }}
              >
                <SelectTrigger
                  aria-label="Select career track"
                  className="w-full cursor-pointer bg-background pl-8 text-[13px] font-medium text-foreground"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  className="border-border bg-popover text-popover-foreground"
                >
                  {CAREER_TRACKS.map((item) => (
                    <SelectItem
                      key={item.id}
                      value={item.id}
                      className="cursor-pointer text-[13px]"
                    >
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                ref={searchInputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tech..."
                aria-label="Search technology"
                className="h-8 bg-background pl-8 pr-7 text-[13px] md:text-[13px]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-2 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Topics" className="flex-1 space-y-5 px-3 py-4">
            <div>
              <div className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Overview
              </div>
              <Link
                href={trackHomeHref}
                onClick={onClose}
                className={cn(
                  "block rounded-md px-2.5 py-1.5 text-sm transition-colors",
                  isOverviewActive
                    ? "bg-primary/10 font-medium text-primary"
                    : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                )}
              >
                Track Overview
              </Link>
            </div>

            <div>
              <div className="mb-1.5 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                Technologies
              </div>
              {filteredTopics.length > 0 ? (
                <div className="space-y-0.5">
                  {filteredTopics.map((topic) => {
                    const href = `/${track}/${topic.slug}`;
                    const isExactActive = pathname === href;
                    const isWithinTopic =
                      pathname === href || pathname.startsWith(`${href}/`);
                    const showSections =
                      Boolean(topic.sections?.length) &&
                      (isWithinTopic || Boolean(normalizedQuery));

                    const topicProgress = isAuthenticated
                      ? getTopicProgress(topic, readIds)
                      : null;

                    return (
                      <div key={topic.slug}>
                        <Link
                          href={href}
                          onClick={onClose}
                          className={cn(
                            "flex items-center justify-between gap-2 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                            isExactActive
                              ? "bg-primary/10 font-medium text-primary"
                              : isWithinTopic
                                ? "font-medium text-foreground"
                                : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                          )}
                        >
                          <span className="truncate">{topic.name}</span>
                          {topicProgress && (
                            <TopicProgressRing
                              percentage={topicProgress.percentage}
                              read={topicProgress.read}
                              total={topicProgress.total}
                            />
                          )}
                        </Link>

                        {showSections && topic.sections && (
                          <div className="mt-1 ml-3 space-y-0.5 border-l border-border pl-2.5">
                            {topic.sections.map((section) => {
                              const sectionHref = `${href}/${section.slug}`;
                              const isSectionActive = pathname === sectionHref;
                              return (
                                <Link
                                  key={section.slug}
                                  href={sectionHref}
                                  onClick={onClose}
                                  className={cn(
                                    "block rounded-md px-2 py-1 text-[13px] transition-colors",
                                    isSectionActive
                                      ? "bg-primary/10 font-medium text-primary"
                                      : "text-muted-foreground hover:bg-accent/50 hover:text-foreground"
                                  )}
                                >
                                  {section.name}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="px-2.5 py-2 text-[13px] text-muted-foreground">
                  No matching tech found.
                </p>
              )}
            </div>
          </nav>
        </div>
      </aside>
    </>
  );
}
