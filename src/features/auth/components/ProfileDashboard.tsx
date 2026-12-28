"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, BookOpenCheck, RotateCcw } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/features/auth/context/AuthContext";
import { useReadProgress } from "@/features/interview-prep/context/ReadProgressContext";
import { getOverallProgress } from "@/features/interview-prep/data/progress";

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "U";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function ProfileDashboard() {
  const router = useRouter();
  const { user, isAuthenticated, isLoading } = useAuth();
  const { readIds, resetProgress } = useReadProgress();
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace("/login");
    }
  }, [isLoading, isAuthenticated, router]);

  const progress = useMemo(() => getOverallProgress(readIds), [readIds]);

  if (isLoading || !user) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        <AppHeader maxWidthClass="max-w-5xl" sticky />
        <main className="mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-16">
          <p className="text-sm text-muted-foreground">Loading profile...</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader maxWidthClass="max-w-5xl" sticky />

      <main className="mx-auto w-full max-w-5xl flex-1 px-3 py-6 sm:px-6 sm:py-10">
        {/* User Profile Header */}
        <Card className="py-5 sm:py-6">
          <CardContent className="px-4 sm:px-6">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-muted text-lg font-bold text-foreground">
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
                  <h1 className="font-serif text-2xl font-bold tracking-tight text-foreground truncate">
                    {user.name}
                  </h1>
                  <p className="text-sm text-muted-foreground truncate">
                    {user.email}
                  </p>
                  <Badge
                    variant="secondary"
                    className="mt-1.5 bg-primary/10 text-[11px] font-semibold uppercase tracking-wider text-primary"
                  >
                    {user.role}
                  </Badge>
                </div>
              </div>

              {progress.read > 0 && (
                <div className="flex items-center gap-2">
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
                      onClick={() => setConfirmReset(true)}
                    >
                      <RotateCcw className="mr-1.5 h-3.5 w-3.5" />
                      Reset progress
                    </Button>
                  )}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Overall Reading Progress */}
        <Card className="mt-5 py-5 sm:mt-6 sm:py-6">
          <CardContent className="px-4 sm:px-6">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <BookOpenCheck className="h-4 w-4 text-primary" />
                  <span>Overall Reading Progress</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  <span className="font-semibold text-foreground">
                    {progress.read}
                  </span>{" "}
                  of{" "}
                  <span className="font-semibold text-foreground">
                    {progress.total}
                  </span>{" "}
                  interview questions marked as read
                </p>
              </div>
              <div className="font-serif text-4xl font-bold text-primary">
                {progress.percentage}%
              </div>
            </div>

            <Progress
              value={progress.percentage}
              className="mt-4 h-3 bg-muted"
            />
          </CardContent>
        </Card>

        {/* Per-Track & Topic Breakdown */}
        <section className="mt-8 space-y-5">
          <h2 className="font-serif text-xl font-bold text-foreground">
            Progress by Career Track
          </h2>

          <div className="grid gap-5">
            {progress.tracks.map((trackItem) => (
              <Card key={trackItem.track.id} className="py-5 sm:py-6">
                <CardContent className="px-4 sm:px-6">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <Link
                        href={trackItem.href}
                        className="inline-flex items-center gap-1.5 font-serif text-lg font-bold text-foreground hover:text-primary hover:underline"
                      >
                        {trackItem.track.label}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {trackItem.read} / {trackItem.total} questions read
                      </p>
                    </div>
                    <span className="text-lg font-bold text-foreground">
                      {trackItem.percentage}%
                    </span>
                  </div>

                  <Progress
                    value={trackItem.percentage}
                    className="mt-3 h-2 bg-muted"
                  />

                  <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {trackItem.topics.map((topic) => (
                      <div
                        key={topic.slug}
                        className="rounded-lg border border-border/80 bg-background/60 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <Link
                            href={topic.href}
                            className="text-sm font-semibold text-foreground hover:text-primary hover:underline"
                          >
                            {topic.name}
                          </Link>
                          <span className="font-mono text-xs font-semibold text-primary">
                            {topic.percentage}%
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs text-muted-foreground">
                          {topic.read} / {topic.total} read
                        </p>
                        <Progress
                          value={topic.percentage}
                          className="mt-2 h-1.5 bg-muted"
                        />

                        {topic.sections.length > 0 && (
                          <ul className="mt-3 space-y-1.5 border-t border-border/60 pt-2.5">
                            {topic.sections.map((section) => (
                              <li
                                key={section.slug}
                                className="flex items-center justify-between gap-2 text-xs"
                              >
                                <Link
                                  href={section.href}
                                  className="truncate text-muted-foreground hover:text-primary hover:underline"
                                >
                                  {section.name}
                                </Link>
                                <span className="shrink-0 font-mono text-[11px] text-foreground/80">
                                  {section.read}/{section.total} (
                                  {section.percentage}%)
                                </span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
