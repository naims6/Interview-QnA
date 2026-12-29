"use client";

import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface AiInterviewerTileProps {
  name: string;
  role: string;
  status: "speaking" | "listening" | "thinking";
  currentCaption: string;
  showCaptions: boolean;
  isVoiceEnabled: boolean;
  onToggleVoice: () => void;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AiInterviewerTile({
  name,
  role,
  status,
  currentCaption,
  showCaptions,
  isVoiceEnabled,
  onToggleVoice,
}: AiInterviewerTileProps) {
  const isSpeaking = status === "speaking";

  return (
    <div
      className={cn(
        "relative flex h-full min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-xl border bg-zinc-900 p-6 text-white transition-all",
        isSpeaking
          ? "border-sky-400/80 ring-2 ring-sky-400/30"
          : "border-white/10"
      )}
    >
      {/* Top-left participant badge */}
      <div className="absolute top-3 left-3 flex items-center gap-2 rounded-md bg-black/55 px-2.5 py-1 text-xs backdrop-blur-sm">
        <span
          className={cn(
            "size-2 rounded-full",
            isSpeaking
              ? "bg-sky-400"
              : status === "thinking"
                ? "animate-pulse bg-amber-400"
                : "bg-emerald-400"
          )}
        />
        <span className="font-medium text-zinc-100">{name}</span>
        <span className="hidden text-zinc-400 sm:inline">• {role}</span>
      </div>

      {/* Top-right voice mute toggle */}
      <Button
        type="button"
        variant="ghost"
        size="icon-sm"
        onClick={onToggleVoice}
        title={isVoiceEnabled ? "Mute interviewer audio" : "Unmute interviewer audio"}
        aria-label={isVoiceEnabled ? "Mute interviewer audio" : "Unmute interviewer audio"}
        className="absolute top-3 right-3 bg-black/55 text-zinc-300 backdrop-blur-sm hover:bg-black/75 hover:text-white"
      >
        {isVoiceEnabled ? (
          <Volume2 className="size-3.5 text-zinc-200" />
        ) : (
          <VolumeX className="size-3.5 text-zinc-400" />
        )}
      </Button>

      {/* Center Participant Avatar */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            "flex size-24 items-center justify-center rounded-full border-2 bg-zinc-800 text-2xl font-semibold tracking-tight text-zinc-100 transition-all duration-200",
            isSpeaking
              ? "scale-[1.03] border-sky-400 shadow-[0_0_0_6px_rgba(56,189,248,0.15)]"
              : "border-white/15"
          )}
        >
          {getInitials(name)}
        </div>

        <span className="mt-3 text-xs font-medium text-zinc-400">
          {status === "speaking"
            ? "Speaking"
            : status === "thinking"
              ? "Thinking…"
              : "Listening"}
        </span>
      </div>

      {/* Bottom Live Captions */}
      {showCaptions && currentCaption && (
        <div className="absolute inset-x-4 bottom-4 rounded-lg bg-black/70 px-3.5 py-2.5 text-center text-sm leading-relaxed text-zinc-100 backdrop-blur-sm">
          {currentCaption}
        </div>
      )}
    </div>
  );
}
