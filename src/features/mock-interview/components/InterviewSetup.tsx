"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Clock, History, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  DURATION_OPTIONS,
  LEVEL_OPTIONS,
  PERSONA_OPTIONS,
  TRACK_OPTIONS,
} from "../data/questionBank";
import type { InterviewConfig, InterviewTrack } from "../types";

const MAX_PROMPT_WORDS = 50;

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function clampToMaxWords(text: string, maxWords: number): string {
  const words = text.trim().split(/\s+/).filter(Boolean);
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(" ");
}

interface InterviewSetupProps {
  initialConfig: InterviewConfig;
  savedCount: number;
  onContinue: (config: InterviewConfig) => void;
}

export function InterviewSetup({
  initialConfig,
  savedCount,
  onContinue,
}: InterviewSetupProps) {
  const [config, setConfig] = useState<InterviewConfig>(initialConfig);
  const wordCount = countWords(config.focusPrompt);

  const activeDuration =
    DURATION_OPTIONS.find((d) => d.value === config.duration) ??
    DURATION_OPTIONS[1];
  const activeTrack =
    TRACK_OPTIONS.find((t) => t.value === config.track) ?? TRACK_OPTIONS[0];
  const activeLevel =
    LEVEL_OPTIONS.find((l) => l.value === config.level) ?? LEVEL_OPTIONS[1];
  const activePersona =
    PERSONA_OPTIONS.find((p) => p.value === config.persona) ??
    PERSONA_OPTIONS[1];

  const handleTrackChange = (track: InterviewTrack) => {
    setConfig((prev) => ({ ...prev, track }));
  };

  const handlePromptChange = (value: string) => {
    setConfig((prev) => ({
      ...prev,
      focusPrompt: clampToMaxWords(value, MAX_PROMPT_WORDS),
    }));
  };

  return (
    <div className="mx-auto w-full max-w-3xl space-y-6 px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-border pb-5">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">
              Mock Interview
            </h1>
            <Badge variant="secondary" className="gap-1 text-xs font-medium">
              <Sparkles className="size-3" />
              AI Studio
            </Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            Configure your interview session, calibrate difficulty, and practice with real-time voice or text.
          </p>
        </div>

        {savedCount > 0 && (
          <Button asChild variant="outline" size="sm" className="gap-1.5">
            <Link href="/mock-interview/review">
              <History className="size-4" />
              Past Reviews ({savedCount})
            </Link>
          </Button>
        )}
      </div>

      <Card className="py-5">
        <CardHeader className="pb-0">
          <div className="flex items-center justify-between gap-2">
            <CardTitle className="text-sm font-medium">Session Duration</CardTitle>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="size-3.5" />
              {activeDuration.subtitle}
            </span>
          </div>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {DURATION_OPTIONS.map((opt) => {
            const active = config.duration === opt.value;
            return (
              <Button
                key={opt.value}
                type="button"
                variant={active ? "default" : "outline"}
                onClick={() =>
                  setConfig((prev) => ({ ...prev, duration: opt.value }))
                }
                className="h-10 w-full font-medium"
              >
                {opt.label}
              </Button>
            );
          })}
        </CardContent>
      </Card>

      <Card className="py-5">
        <CardHeader className="pb-0">
          <CardTitle className="text-sm font-medium">Role Track</CardTitle>
          <CardDescription className="text-xs">
            {activeTrack.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {TRACK_OPTIONS.map((track) => {
            const active = config.track === track.value;
            return (
              <Button
                key={track.value}
                type="button"
                variant={active ? "secondary" : "outline"}
                onClick={() => handleTrackChange(track.value)}
                className={cn(
                  "h-auto min-h-10 w-full justify-start px-3.5 py-2.5 text-left font-medium whitespace-normal",
                  active && "border-primary bg-primary/10 text-primary ring-1 ring-primary hover:bg-primary/15"
                )}
              >
                {track.label}
              </Button>
            );
          })}
        </CardContent>
      </Card>

      <Card className="py-5">
        <CardHeader className="pb-0">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="focus-prompt"
              className="text-sm font-medium leading-none text-foreground"
            >
              Expertise or Focus Topic
            </label>
            <span
              className={cn(
                "text-xs",
                wordCount >= MAX_PROMPT_WORDS
                  ? "font-medium text-amber-600 dark:text-amber-400"
                  : "text-muted-foreground"
              )}
            >
              {wordCount} / {MAX_PROMPT_WORDS} words
            </span>
          </div>
          <CardDescription className="text-xs">
            Optional — tailor questions toward your stack or target role.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Textarea
            id="focus-prompt"
            value={config.focusPrompt}
            onChange={(e) => handlePromptChange(e.target.value)}
            placeholder="Briefly describe your expertise or what you want to be interviewed on (e.g., React, Next.js, state management, and web performance)..."
            rows={3}
            className="resize-none bg-background text-sm"
          />
        </CardContent>
      </Card>

      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="py-5">
          <CardHeader className="pb-0">
            <CardTitle className="text-sm font-medium">Experience Level</CardTitle>
            <CardDescription className="text-xs">
              {activeLevel.hint}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-2">
            {LEVEL_OPTIONS.map((lvl) => {
              const active = config.level === lvl.value;
              return (
                <Button
                  key={lvl.value}
                  type="button"
                  variant={active ? "secondary" : "outline"}
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, level: lvl.value }))
                  }
                  className={cn(
                    "h-9 w-full px-2 text-xs font-medium sm:text-sm",
                    active && "border-primary bg-primary/10 text-primary ring-1 ring-primary hover:bg-primary/15"
                  )}
                >
                  {lvl.label}
                </Button>
              );
            })}
          </CardContent>
        </Card>

        <Card className="py-5">
          <CardHeader className="pb-0">
            <CardTitle className="text-sm font-medium">Interviewer Persona</CardTitle>
            <CardDescription className="text-xs">
              {activePersona.name} • {activePersona.style}
            </CardDescription>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-2">
            {PERSONA_OPTIONS.map((p) => {
              const active = config.persona === p.value;
              return (
                <Button
                  key={p.value}
                  type="button"
                  variant={active ? "secondary" : "outline"}
                  onClick={() =>
                    setConfig((prev) => ({ ...prev, persona: p.value }))
                  }
                  className={cn(
                    "h-9 w-full px-2 text-xs font-medium sm:text-sm",
                    active && "border-primary bg-primary/10 text-primary ring-1 ring-primary hover:bg-primary/15"
                  )}
                >
                  {p.name.split(" ")[0]}
                </Button>
              );
            })}
          </CardContent>
        </Card>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
        <p className="text-xs text-muted-foreground">
          Camera &amp; microphone can be tested in the green room before joining.
        </p>
        <Button size="lg" className="gap-2" onClick={() => onContinue(config)}>
          Enter Green Room
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
