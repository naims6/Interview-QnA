"use client";

import { useEffect, useRef } from "react";
import {
  AlertCircle,
  ArrowLeft,
  Mic,
  MicOff,
  RefreshCw,
  Video,
  VideoOff,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { PERSONA_OPTIONS } from "../data/questionBank";
import type { PermissionStatus } from "../hooks/useMediaDevices";
import type { InterviewConfig } from "../types";

interface GreenRoomLobbyProps {
  config: InterviewConfig;
  stream: MediaStream | null;
  permissionStatus: PermissionStatus;
  errorMessage: string | null;
  isCameraOn: boolean;
  isMicMuted: boolean;
  audioLevel: number;
  videoDevices: { deviceId: string; label: string }[];
  audioDevices: { deviceId: string; label: string }[];
  selectedVideoId: string;
  selectedAudioId: string;
  onRequestMedia: () => void;
  onToggleCamera: () => void;
  onToggleMic: () => void;
  onSelectVideo: (id: string) => void;
  onSelectAudio: (id: string) => void;
  onBack: () => void;
  onJoinRoom: () => void;
}

export function GreenRoomLobby({
  config,
  stream,
  permissionStatus,
  errorMessage,
  isCameraOn,
  isMicMuted,
  audioLevel,
  videoDevices,
  audioDevices,
  selectedVideoId,
  selectedAudioId,
  onRequestMedia,
  onToggleCamera,
  onToggleMic,
  onSelectVideo,
  onSelectAudio,
  onBack,
  onJoinRoom,
}: GreenRoomLobbyProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (permissionStatus === "idle") {
      onRequestMedia();
    }
  }, [onRequestMedia, permissionStatus]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.srcObject = stream;
  }, [stream]);

  const persona =
    PERSONA_OPTIONS.find((p) => p.value === config.persona) ??
    PERSONA_OPTIONS[1];

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <Button variant="ghost" size="sm" onClick={onBack} className="gap-1.5">
          <ArrowLeft className="size-4" />
          Back to Setup
        </Button>
        <Badge variant="outline">
          {config.duration} min • {config.track.replace("-", " ")}
        </Badge>
      </div>

      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle className="text-xl">Ready to join the interview?</CardTitle>
          <CardDescription>
            Check your camera and microphone before entering the room with{" "}
            <span className="font-medium text-foreground">{persona.name}</span>.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-5">
          {/* Video Preview */}
          <div className="space-y-3 md:col-span-3">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border bg-zinc-950">
              {stream && isCameraOn ? (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="h-full w-full -scale-x-100 object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-zinc-400">
                  <div className="flex size-16 items-center justify-center rounded-full bg-zinc-800 text-lg font-semibold text-zinc-200">
                    You
                  </div>
                  <p className="text-xs">
                    {permissionStatus === "denied" ||
                    permissionStatus === "unavailable"
                      ? "Camera unavailable — you can still join in audio/text mode"
                      : "Camera is turned off"}
                  </p>
                </div>
              )}

              {/* Bottom preview controls */}
              <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-3">
                <Button
                  type="button"
                  size="icon"
                  variant={isMicMuted ? "destructive" : "secondary"}
                  onClick={onToggleMic}
                  className="size-10 rounded-full shadow-md"
                  aria-label={isMicMuted ? "Unmute microphone" : "Mute microphone"}
                >
                  {isMicMuted ? (
                    <MicOff className="size-4" />
                  ) : (
                    <Mic className="size-4" />
                  )}
                </Button>
                <Button
                  type="button"
                  size="icon"
                  variant={!isCameraOn ? "destructive" : "secondary"}
                  onClick={onToggleCamera}
                  className="size-10 rounded-full shadow-md"
                  aria-label={isCameraOn ? "Turn camera off" : "Turn camera on"}
                >
                  {isCameraOn ? (
                    <Video className="size-4" />
                  ) : (
                    <VideoOff className="size-4" />
                  )}
                </Button>
              </div>
            </div>

            {/* Mic Level Meter */}
            <div className="flex items-center gap-3 rounded-lg border border-border bg-muted/40 px-3 py-2">
              {isMicMuted ? (
                <MicOff className="size-4 shrink-0 text-destructive" />
              ) : (
                <Mic className="size-4 shrink-0 text-primary" />
              )}
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-border">
                <div
                  className={cn(
                    "h-full rounded-full transition-all duration-75",
                    audioLevel > 65 ? "bg-emerald-500" : "bg-primary"
                  )}
                  style={{ width: `${audioLevel}%` }}
                />
              </div>
              <span className="w-16 text-right text-xs text-muted-foreground">
                {isMicMuted ? "Muted" : audioLevel > 10 ? "Active" : "Quiet"}
              </span>
            </div>

            {errorMessage && (
              <div className="flex items-start justify-between gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 size-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={onRequestMedia}
                  className="h-7 shrink-0 gap-1 text-xs"
                >
                  <RefreshCw className="size-3" />
                  Retry
                </Button>
              </div>
            )}
          </div>

          {/* Device & Join Column */}
          <div className="flex flex-col justify-between space-y-4 md:col-span-2">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">
                  Camera
                </label>
                <Select
                  value={selectedVideoId || videoDevices[0]?.deviceId || ""}
                  onValueChange={onSelectVideo}
                  disabled={videoDevices.length === 0}
                >
                  <SelectTrigger className="w-full bg-background">
                    <SelectValue placeholder="Default Camera" />
                  </SelectTrigger>
                  <SelectContent>
                    {videoDevices.map((d) => (
                      <SelectItem key={d.deviceId} value={d.deviceId}>
                        {d.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-muted-foreground">
                  Microphone
                </label>
                <Select
                  value={selectedAudioId || audioDevices[0]?.deviceId || ""}
                  onValueChange={onSelectAudio}
                  disabled={audioDevices.length === 0}
                >
                  <SelectTrigger className="w-full bg-background">
                    <SelectValue placeholder="Default Microphone" />
                  </SelectTrigger>
                  <SelectContent>
                    {audioDevices.map((d) => (
                      <SelectItem key={d.deviceId} value={d.deviceId}>
                        {d.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-lg border border-border bg-muted/30 p-3 text-xs text-muted-foreground">
                <p className="font-medium text-foreground">Call Tips</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-4">
                  <li>AI interviewer will appear on the left, your video on the right.</li>
                  <li>Speak naturally—or use the quick text editor if in a quiet space.</li>
                  <li>Timer starts as soon as you join the room.</li>
                </ul>
              </div>
            </div>

            <Button size="lg" className="w-full" onClick={onJoinRoom}>
              Join Interview Room
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
