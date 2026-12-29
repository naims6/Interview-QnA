"use client";

import { useEffect, useRef } from "react";
import { Mic, MicOff, User, VideoOff } from "lucide-react";
import { cn } from "@/lib/utils";

interface UserVideoTileProps {
  stream: MediaStream | null;
  isCameraOn: boolean;
  isMicMuted: boolean;
  audioLevel: number;
  liveTranscriptPreview: string;
  showCaptions: boolean;
}

export function UserVideoTile({
  stream,
  isCameraOn,
  isMicMuted,
  audioLevel,
  liveTranscriptPreview,
  showCaptions,
}: UserVideoTileProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isSpeaking = !isMicMuted && audioLevel > 14;

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.srcObject = stream;
  }, [stream]);

  return (
    <div
      className={cn(
        "relative flex h-full min-h-[280px] flex-col items-center justify-center overflow-hidden rounded-2xl border bg-zinc-950 text-white shadow-lg transition-all",
        isSpeaking
          ? "border-emerald-400/80 ring-2 ring-emerald-400/25"
          : "border-white/10"
      )}
    >
      {stream && isCameraOn ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="h-full w-full -scale-x-100 object-cover"
        />
      ) : (
        <div className="flex flex-col items-center justify-center gap-3 text-zinc-400">
          <div className="flex size-24 items-center justify-center rounded-full border border-white/15 bg-zinc-800/90">
            <User className="size-10 text-zinc-300" />
          </div>
          <div className="flex items-center gap-1.5 text-xs text-zinc-400">
            <VideoOff className="size-3.5" />
            <span>Camera is off</span>
          </div>
        </div>
      )}

      {/* Top-left participant label */}
      <div className="absolute top-3.5 left-3.5 flex items-center gap-2 rounded-full border border-white/10 bg-black/55 px-3 py-1 backdrop-blur-md">
        {isMicMuted ? (
          <MicOff className="size-3.5 text-rose-400" />
        ) : (
          <Mic
            className={cn(
              "size-3.5 transition-colors",
              isSpeaking ? "text-emerald-400" : "text-zinc-300"
            )}
          />
        )}
        <span className="text-xs font-medium text-zinc-100">You (Candidate)</span>
      </div>

      {/* Top-right mic activity bar */}
      {!isMicMuted && (
        <div className="absolute top-3.5 right-3.5 flex items-center gap-1.5 rounded-full border border-white/10 bg-black/55 px-2.5 py-1.5 backdrop-blur-md">
          <div className="h-1.5 w-12 overflow-hidden rounded-full bg-white/15">
            <div
              className="h-full rounded-full bg-emerald-400 transition-all duration-75"
              style={{ width: `${audioLevel}%` }}
            />
          </div>
        </div>
      )}

      {/* Bottom live speech-to-text preview */}
      {showCaptions && liveTranscriptPreview && (
        <div className="absolute inset-x-4 bottom-4 rounded-xl border border-white/10 bg-black/65 px-3.5 py-2 text-xs leading-relaxed text-zinc-100 backdrop-blur-md">
          <span className="mr-1.5 font-semibold text-emerald-400">You:</span>
          {liveTranscriptPreview}
        </div>
      )}
    </div>
  );
}
