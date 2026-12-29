"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, ChevronUp, Clock, AlertTriangle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { InterviewReport } from "../types";

interface FeedbackReportProps {
  report: InterviewReport;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins === 0) return `${secs}s`;
  return `${mins}m ${secs}s`;
}

function getScoreColor(score: number): string {
  if (score >= 80) return "text-emerald-600 dark:text-emerald-400";
  if (score >= 65) return "text-sky-600 dark:text-sky-400";
  if (score >= 50) return "text-amber-600 dark:text-amber-400";
  return "text-rose-600 dark:text-rose-400";
}

function getIndicatorClass(score: number): string {
  if (score >= 80) return "bg-emerald-500";
  if (score >= 65) return "bg-sky-500";
  if (score >= 50) return "bg-amber-500";
  return "bg-rose-500";
}

function getVerdictBadgeVariant(
  verdict: InterviewReport["verdict"]
): "default" | "secondary" | "destructive" | "outline" {
  if (verdict === "Strong Hire Signal" || verdict === "Hire Signal") {
    return "default";
  }
  if (verdict === "Borderline — Needs Polish") {
    return "secondary";
  }
  return "destructive";
}

export function FeedbackReport({ report }: FeedbackReportProps) {
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>(
    report.questionEvaluations[0]?.questionId ?? null
  );

  return (
    <div className="space-y-6">
      {/* Header Summary */}
      <Card className="py-5">
        <CardContent className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <Badge variant="outline" className="capitalize">
                {report.config.track.replace("-", " ")}
              </Badge>
              <Badge variant="secondary" className="capitalize">
                {report.config.level}
              </Badge>
              <span className="inline-flex items-center gap-1">
                <Clock className="size-3.5" />
                {formatDuration(report.durationUsedSeconds)} /{" "}
                {report.config.duration}m
              </span>
              <span>•</span>
              <span>{new Date(report.createdAt).toLocaleString()}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h2 className="text-xl font-semibold tracking-tight">
                Performance Summary
              </h2>
              <Badge variant={getVerdictBadgeVariant(report.verdict)}>
                {report.verdict}
              </Badge>
            </div>
          </div>

          <div className="flex items-baseline gap-1.5 rounded-xl border border-border bg-muted/30 px-4 py-2.5">
            <span
              className={cn(
                "text-3xl font-bold tracking-tight",
                getScoreColor(report.overallScore)
              )}
            >
              {report.overallScore}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              / 100
            </span>
          </div>
        </CardContent>
      </Card>

      {/* 4-Pillar Breakdown */}
      <section className="grid gap-4 sm:grid-cols-2">
        {report.pillars.map((pillar) => (
          <Card key={pillar.id} className="gap-3 py-4">
            <CardContent className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium">{pillar.label}</span>
                <span
                  className={cn(
                    "text-sm font-semibold",
                    getScoreColor(pillar.score)
                  )}
                >
                  {pillar.score}%
                </span>
              </div>
              <Progress
                value={pillar.score}
                indicatorClassName={getIndicatorClass(pillar.score)}
              />
              <p className="text-xs leading-relaxed text-muted-foreground">
                {pillar.summary}
              </p>
            </CardContent>
          </Card>
        ))}
      </section>

      {/* Strengths & Areas Needing Improvement */}
      <section className="grid gap-4 md:grid-cols-2">
        <Card className="gap-3 py-5">
          <CardHeader className="pb-0">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              <CheckCircle2 className="size-4 text-emerald-500" />
              Strengths
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {report.strengths.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="gap-3 py-5">
          <CardHeader className="pb-0">
            <CardTitle className="flex items-center gap-2 text-sm font-semibold">
              <AlertTriangle className="size-4 text-amber-500" />
              Where to Improve
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {report.improvements.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      {/* Question-by-Question Review */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-foreground">
          Conversation Review
        </h3>
        <Card className="gap-0 overflow-hidden py-0">
          <div className="divide-y divide-border">
            {report.questionEvaluations.map((qe, idx) => {
              const isOpen = expandedQuestionId === qe.questionId;
              return (
                <div key={qe.questionId}>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() =>
                      setExpandedQuestionId(isOpen ? null : qe.questionId)
                    }
                    className="h-auto w-full justify-between gap-4 rounded-none px-4 py-3.5 text-left font-normal whitespace-normal hover:bg-muted/40"
                  >
                    <div className="space-y-0.5">
                      <span className="text-xs font-medium text-muted-foreground">
                        {idx + 1}. {qe.topic}
                      </span>
                      <p className="text-sm font-medium text-foreground">
                        {qe.questionPrompt}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-3">
                      <Badge
                        variant="outline"
                        className={cn("font-semibold", getScoreColor(qe.score))}
                      >
                        {qe.score}/100
                      </Badge>
                      {isOpen ? (
                        <ChevronUp className="size-4 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="size-4 text-muted-foreground" />
                      )}
                    </div>
                  </Button>

                  {isOpen && (
                    <div className="space-y-4 border-t border-border bg-muted/20 px-4 py-4 text-sm">
                      <div>
                        <p className="text-xs font-medium text-muted-foreground">
                          Your Response
                        </p>
                        <p className="mt-1 rounded-md border border-border bg-background p-3 text-sm leading-relaxed">
                          {qe.answerText || (
                            <span className="italic text-muted-foreground">
                              No response recorded.
                            </span>
                          )}
                        </p>
                      </div>

                      {(qe.matchedConcepts.length > 0 ||
                        qe.missedConcepts.length > 0) && (
                        <div className="flex flex-wrap gap-1.5">
                          {qe.matchedConcepts.map((concept) => (
                            <Badge
                              key={`matched-${concept}`}
                              variant="secondary"
                              className="bg-emerald-500/10 text-emerald-700 dark:text-emerald-300"
                            >
                              + {concept}
                            </Badge>
                          ))}
                          {qe.missedConcepts.slice(0, 4).map((concept) => (
                            <Badge
                              key={`missed-${concept}`}
                              variant="outline"
                              className="text-muted-foreground"
                            >
                              Missed: {concept}
                            </Badge>
                          ))}
                        </div>
                      )}

                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">
                            Feedback
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-foreground">
                            {qe.feedback}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-medium text-muted-foreground">
                            Improvement Tip
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-foreground">
                            {qe.improvementTip}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </Card>
      </section>
    </div>
  );
}
