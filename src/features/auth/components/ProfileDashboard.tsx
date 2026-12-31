"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BriefcaseBusiness, RotateCcw } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { LogoLoader } from "@/components/LogoLoader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/features/auth/context/AuthContext";
import { useReadProgress } from "@/features/interview-prep/context/ReadProgressContext";
import type { CareerTrackId } from "@/features/interview-prep/data";
import { getOverallProgress } from "@/features/interview-prep/data/progress";
import { cn } from "@/lib/utils";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function getProgressTone(percentage: number): { bar: string; text: string } {
  if (percentage === 100) {
    return {
      bar: "bg-emerald-600 dark:bg-emerald-500",
      text: "text-emerald-600 dark:text-emerald-400",
    };
  }
  if (percentage > 65) {
    return {
      bar: "bg-amber-500 dark:bg-amber-400",
      text: "text-amber-600 dark:text-amber-400",
    };
  }
  return {
    bar: "bg-primary",
    text: "text-primary",
  };
}

export function ProfileDashboard() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const { readIds, resetProgress } = useReadProgress();
  const [confirmReset, setConfirmReset] = useState(false);
  const [selectedTrackId, setSelectedTrackId] =
    useState<CareerTrackId>("fullstack");

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  const progress = useMemo(() => getOverallProgress(readIds), [readIds]);
  const activeTrack =
    progress.tracks.find((item) => item.track.id === selectedTrackId) ??
    progress.tracks[0];

  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <AppHeader maxWidthClass="max-w-5xl" sticky />
        <main className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-16">
          <LogoLoader />
        </main>
        <Footer maxWidthClass="max-w-5xl" />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader maxWidthClass="max-w-5xl" sticky />

      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-6 sm:px-6 sm:py-10">
        {/* User Profile Header */}
        <section className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-card text-lg font-bold text-foreground">
              {user.avatarUrl ? (
                <Image
                  src={user.avatarUrl}
                  alt={user.name}
                  width={56}
                  height={56}
                  unoptimized
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>{getInitials(user.name)}</span>
              )}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground truncate">
                  {user.name}
                </h1>
                <Badge
                  variant="secondary"
                  className="bg-primary/10 text-[11px] font-semibold uppercase tracking-wider text-primary"
                >
                  {user.role}
                </Badge>
              </div>
              <p className="mt-0.5 text-sm text-muted-foreground truncate">
                {user.email}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button asChild size="sm">
              <Link href="/job-tracker">
                <BriefcaseBusiness className="h-4 w-4" />
                Job Application Tracker
              </Link>
            </Button>

            {progress.read > 0 && (
              <>
                {confirmReset ? (
                  <>
                    <Button
                      type="button"
                      size="sm"
                      variant="destructive"
                      onClick={() => {
                        resetProgress();
                        setConfirmReset(false);
                      }}
                    >
                      Confirm reset
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => setConfirmReset(false)}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    className="bg-card"
                    onClick={() => setConfirmReset(true)}
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Reset progress
                  </Button>
                )}
              </>
            )}
          </div>
        </section>

        {/* Career Track Filter & Breakdown */}
        <section className="mt-6 space-y-6 sm:mt-8">
          <div className="flex flex-col gap-3 border-b border-border sm:flex-row sm:items-end sm:justify-between">
            <div
              role="tablist"
              aria-label="Filter by career track"
              className="flex items-center gap-1 overflow-x-auto"
            >
              {progress.tracks.map((trackItem) => {
                const isSelected = trackItem.track.id === activeTrack?.track.id;
                return (
                  <button
                    key={trackItem.track.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedTrackId(trackItem.track.id)}
                    className={cn(
                      "relative inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors",
                      isSelected
                        ? "border-primary text-foreground"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <span>{trackItem.track.label}</span>
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.5 font-mono text-[11px] tabular-nums leading-none",
                        isSelected
                          ? "bg-primary/10 font-semibold text-primary"
                          : "bg-muted text-muted-foreground"
                      )}
                    >
                      {trackItem.percentage}%
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {activeTrack && (() => {
            const trackTone = getProgressTone(activeTrack.percentage);
            return (
              <div key={activeTrack.track.id} className="space-y-5">
                {/* Track Summary Strip */}
                <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h2 className="font-serif text-lg font-bold text-foreground">
                        {activeTrack.track.label}
                      </h2>
                      <span
                        className={cn(
                          "font-mono text-xs font-semibold tabular-nums",
                          trackTone.text
                        )}
                      >
                        {activeTrack.read} / {activeTrack.total} read (
                        {activeTrack.percentage}%)
                      </span>
                    </div>
                    <Progress
                      value={activeTrack.percentage}
                      indicatorClassName={trackTone.bar}
                      className="mt-3 h-2 max-w-md bg-muted"
                    />
                  </div>

                  <Button
                    asChild
                    size="sm"
                    variant="outline"
                    className="shrink-0 self-start bg-background sm:self-center"
                  >
                    <Link href={activeTrack.href}>
                      Open track
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </div>

                {/* Topics Grid */}
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {activeTrack.topics.map((topic) => {
                    const topicTone = getProgressTone(topic.percentage);
                    return (
                      <Card
                        key={topic.slug}
                        className="flex flex-col justify-between py-4"
                      >
                        <CardContent className="flex flex-1 flex-col px-4">
                          <div className="flex items-baseline justify-between gap-2">
                            <Link
                              href={topic.href}
                              className="font-serif text-base font-bold text-foreground hover:text-primary hover:underline"
                            >
                              {topic.name}
                            </Link>
                            <span
                              className={cn(
                                "font-mono text-xs font-semibold tabular-nums",
                                topicTone.text
                              )}
                            >
                              {topic.percentage}%
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs tabular-nums text-muted-foreground">
                            {topic.read} of {topic.total} questions read
                          </p>
                          <Progress
                            value={topic.percentage}
                            indicatorClassName={topicTone.bar}
                            className="mt-2.5 h-1.5 bg-muted"
                          />

                          {topic.sections.length > 0 ? (
                            <ul className="mt-4 space-y-1 border-t border-border/70 pt-3">
                              {topic.sections.map((section) => (
                                <li key={section.slug}>
                                  <Link
                                    href={section.href}
                                    className="-mx-2 flex items-center justify-between gap-2 rounded-md px-2 py-1 text-xs transition-colors hover:bg-muted/70"
                                  >
                                    <span className="truncate text-foreground/85">
                                      {section.name}
                                    </span>
                                    <span className="shrink-0 font-mono text-[11px] tabular-nums text-muted-foreground">
                                      {section.read}/{section.total}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <div className="mt-4 border-t border-border/70 pt-3">
                              <Link
                                href={topic.href}
                                className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                              >
                                Practice {topic.name}
                                <ArrowRight className="h-3 w-3" />
                              </Link>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </div>
            );
          })()}
        </section>
      </main>

      <Footer maxWidthClass="max-w-5xl" />
    </div>
  );
}
