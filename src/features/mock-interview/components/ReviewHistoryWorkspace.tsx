"use client";

import { useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Calendar, Clock, FileSearch, Plus, Trash2 } from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  deleteReportFromHistory,
  getReportHistoryServerSnapshot,
  loadReportHistory,
  subscribeReportHistory,
} from "../lib/evaluator";
import { FeedbackReport } from "./FeedbackReport";

interface ReviewHistoryWorkspaceProps {
  initialReportId?: string;
}

export function ReviewHistoryWorkspace({
  initialReportId,
}: ReviewHistoryWorkspaceProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedId = initialReportId ?? searchParams.get("id") ?? undefined;

  const reports = useSyncExternalStore(
    subscribeReportHistory,
    loadReportHistory,
    getReportHistoryServerSnapshot
  );

  const selectedReport = requestedId
    ? reports.find((r) => r.id === requestedId) ?? null
    : reports[0] ?? null;

  const isMissingRequested = Boolean(
    requestedId && reports.length > 0 && !selectedReport
  );

  const handleDelete = (id: string) => {
    const next = deleteReportFromHistory(id);
    if (selectedReport?.id === id || requestedId === id) {
      if (next[0]) {
        router.push(`/mock-interview/review/${encodeURIComponent(next[0].id)}`);
      } else {
        router.push("/mock-interview/review");
      }
    }
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <AppHeader sticky />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border pb-5">
          <div className="flex items-center gap-3">
            <Button asChild variant="ghost" size="sm" className="gap-1.5">
              <Link href="/mock-interview">
                <ArrowLeft className="size-4" />
                Back
              </Link>
            </Button>
            <div>
              <h1 className="text-xl font-semibold tracking-tight">
                Interview Reviews
              </h1>
              <p className="text-xs text-muted-foreground">
                Inspect past session scores, pillar breakdowns, and question-level feedback.
              </p>
            </div>
          </div>

          <Button asChild size="sm" className="gap-1.5">
            <Link href="/mock-interview">
              <Plus className="size-4" />
              New Interview
            </Link>
          </Button>
        </div>

        {reports.length === 0 ? (
          <Card className="border-dashed py-12 text-center shadow-none">
            <CardHeader className="items-center">
              <CardTitle className="text-base">
                No saved interview reviews yet
              </CardTitle>
              <CardDescription>
                Complete a mock interview to see your score and detailed feedback here.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild size="sm">
                <Link href="/mock-interview">Start Mock Interview</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[300px_1fr]">
            {/* Stored Interviews Sidebar */}
            <aside className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                  Saved Sessions
                </p>
                <Badge variant="secondary" className="text-[11px]">
                  {reports.length}
                </Badge>
              </div>
              <div className="space-y-2">
                {reports.map((rep) => {
                  const active = selectedReport?.id === rep.id;
                  return (
                    <div
                      key={rep.id}
                      className={cn(
                        "group relative flex items-center rounded-xl border transition-colors",
                        active
                          ? "border-primary bg-primary/8 ring-1 ring-primary/30"
                          : "border-border bg-card hover:bg-muted/40"
                      )}
                    >
                      <Button
                        asChild
                        variant="ghost"
                        className="h-auto flex-1 flex-col items-stretch justify-start gap-1.5 rounded-xl px-3.5 py-3 pr-10 text-left font-normal hover:bg-transparent"
                      >
                        <Link
                          href={`/mock-interview/review/${encodeURIComponent(rep.id)}`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-sm font-medium capitalize text-foreground">
                              {rep.config.track.replace("-", " ")}
                            </span>
                            <Badge
                              variant={active ? "default" : "secondary"}
                              className="shrink-0 text-[11px] font-semibold"
                            >
                              {rep.overallScore}/100
                            </Badge>
                          </div>
                          <div className="flex items-center gap-3 text-xs text-muted-foreground">
                            <span className="inline-flex items-center gap-1">
                              <Clock className="size-3" />
                              {rep.config.duration}m
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <Calendar className="size-3" />
                              {new Date(rep.createdAt).toLocaleDateString()}
                            </span>
                          </div>
                        </Link>
                      </Button>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => handleDelete(rep.id)}
                        aria-label="Delete review"
                        className="absolute right-2 text-muted-foreground opacity-0 transition-opacity hover:bg-destructive/10 hover:text-destructive group-hover:opacity-100 focus-visible:opacity-100"
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  );
                })}
              </div>
            </aside>

            {/* Selected Review Detail */}
            <div className="min-w-0">
              {isMissingRequested ? (
                <Card className="border-dashed py-10 text-center shadow-none">
                  <CardHeader className="items-center">
                    <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
                      <FileSearch className="size-5" />
                    </div>
                    <CardTitle className="text-base">
                      Interview session not found
                    </CardTitle>
                    <CardDescription>
                      This review may have been deleted or the URL is no longer valid.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {reports[0] && (
                      <Button asChild size="sm">
                        <Link
                          href={`/mock-interview/review/${encodeURIComponent(reports[0].id)}`}
                        >
                          View Latest Review
                        </Link>
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ) : (
                selectedReport && <FeedbackReport report={selectedReport} />
              )}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
