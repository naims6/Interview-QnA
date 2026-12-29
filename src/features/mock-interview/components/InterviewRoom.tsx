"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  Captions,
  Clock,
  Mic,
  MicOff,
  PhoneOff,
  Video,
  VideoOff,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { PERSONA_OPTIONS } from "../data/questionBank";
import { useSpeechIO } from "../hooks/useSpeechIO";
import type {
  AnswerEntry,
  InterviewConfig,
  InterviewQuestion,
} from "../types";
import { AiInterviewerTile } from "./AiInterviewerTile";
import { UserVideoTile } from "./UserVideoTile";

interface InterviewRoomProps {
  config: InterviewConfig;
  questions: InterviewQuestion[];
  stream: MediaStream | null;
  isCameraOn: boolean;
  isMicMuted: boolean;
  audioLevel: number;
  onToggleCamera: () => void;
  onToggleMic: () => void;
  onCompleteInterview: (entries: AnswerEntry[], durationUsedSeconds: number) => void;
}

function formatTimer(totalSeconds: number): string {
  const safe = Math.max(0, totalSeconds);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export function InterviewRoom({
  config,
  questions,
  stream,
  isCameraOn,
  isMicMuted,
  audioLevel,
  onToggleCamera,
  onToggleMic,
  onCompleteInterview,
}: InterviewRoomProps) {
  const totalSeconds = config.duration * 60;
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFollowUpActive, setIsFollowUpActive] = useState(false);
  const [aiStatus, setAiStatus] = useState<"speaking" | "listening" | "thinking">(
    "listening"
  );

  const {
    isAiSpeaking,
    transcript,
    interimTranscript,
    isVoiceEnabled,
    setIsVoiceEnabled,
    isRecognitionSupported,
    speak,
    stopSpeaking,
    startListening,
    stopListening,
    resetTranscript,
  } = useSpeechIO();

  const [showCaptions, setShowCaptions] = useState(true);
  const [entries, setEntries] = useState<AnswerEntry[]>([]);
  const [confirmEndOpen, setConfirmEndOpen] = useState(false);

  const questionStartTimeRef = useRef<number>(0);
  const hasFinishedRef = useRef(false);
  const hasSpokenThisTurnRef = useRef(false);
  const silenceTimerRef = useRef<number | null>(null);

  useEffect(() => {
    questionStartTimeRef.current = Date.now();
  }, []);

  const persona =
    PERSONA_OPTIONS.find((p) => p.value === config.persona) ??
    PERSONA_OPTIONS[1];

  const currentQuestion = questions[currentIndex];
  const currentPrompt = currentQuestion
    ? isFollowUpActive
      ? currentQuestion.followUp
      : currentQuestion.prompt
    : "";

  const combinedAnswer = useMemo(
    () =>
      `${transcript}${interimTranscript ? ` ${interimTranscript}` : ""}`.trim(),
    [interimTranscript, transcript]
  );

  const clearSilenceTimer = useCallback(() => {
    if (silenceTimerRef.current !== null) {
      window.clearTimeout(silenceTimerRef.current);
      silenceTimerRef.current = null;
    }
  }, []);

  const finishSession = useCallback(
    (finalEntries: AnswerEntry[]) => {
      if (hasFinishedRef.current) return;
      hasFinishedRef.current = true;
      clearSilenceTimer();
      stopSpeaking();
      stopListening();
      const used = Math.max(1, totalSeconds - secondsLeft);
      onCompleteInterview(finalEntries, used);
    },
    [
      clearSilenceTimer,
      onCompleteInterview,
      secondsLeft,
      stopListening,
      stopSpeaking,
      totalSeconds,
    ]
  );

  const saveCurrentAnswer = useCallback((): AnswerEntry[] => {
    if (!currentQuestion) return entries;
    const existing = entries.find((e) => e.questionId === currentQuestion.id);
    const mergedText = existing
      ? `${existing.answerText} ${combinedAnswer}`.trim()
      : combinedAnswer;

    const updatedEntry: AnswerEntry = {
      questionId: currentQuestion.id,
      questionPrompt: currentQuestion.prompt,
      topic: currentQuestion.topic,
      answerText: mergedText,
      timeSpentSeconds: Math.round(
        (Date.now() - questionStartTimeRef.current) / 1000
      ),
      usedFollowUp: isFollowUpActive || Boolean(existing?.usedFollowUp),
    };

    const nextEntries = [
      ...entries.filter((e) => e.questionId !== currentQuestion.id),
      updatedEntry,
    ];
    setEntries(nextEntries);
    return nextEntries;
  }, [combinedAnswer, currentQuestion, entries, isFollowUpActive]);

  const advanceConversation = useCallback(() => {
    clearSilenceTimer();
    stopListening();
    hasSpokenThisTurnRef.current = false;
    const nextEntries = saveCurrentAnswer();
    resetTranscript();

    if (!currentQuestion) {
      finishSession(nextEntries);
      return;
    }

    const shouldFollowUp =
      !isFollowUpActive &&
      combinedAnswer.split(/\s+/).length >= 12 &&
      currentIndex < questions.length - 1;

    setAiStatus("thinking");
    window.setTimeout(() => {
      if (hasFinishedRef.current) return;

      if (shouldFollowUp) {
        setIsFollowUpActive(true);
        return;
      }

      if (currentIndex + 1 >= questions.length) {
        finishSession(nextEntries);
        return;
      }

      setIsFollowUpActive(false);
      questionStartTimeRef.current = Date.now();
      setCurrentIndex((prev) => prev + 1);
    }, 750);
  }, [
    clearSilenceTimer,
    combinedAnswer,
    currentIndex,
    currentQuestion,
    finishSession,
    isFollowUpActive,
    questions.length,
    resetTranscript,
    saveCurrentAnswer,
    stopListening,
  ]);

  // Countdown timer
  useEffect(() => {
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  // Auto-finish when timer reaches 0
  useEffect(() => {
    if (secondsLeft === 0 && !hasFinishedRef.current) {
      const nextEntries = saveCurrentAnswer();
      finishSession(nextEntries);
    }
  }, [finishSession, saveCurrentAnswer, secondsLeft]);

  // Speak current prompt when it changes
  useEffect(() => {
    if (!currentPrompt) return;
    hasSpokenThisTurnRef.current = false;
    clearSilenceTimer();
    speak(currentPrompt, () => {
      setAiStatus("listening");
      if (!isMicMuted && isRecognitionSupported) {
        startListening();
      }
    });
  }, [
    clearSilenceTimer,
    currentPrompt,
    isMicMuted,
    isRecognitionSupported,
    speak,
    startListening,
  ]);

  // Pause/resume recognition when mic mute changes
  useEffect(() => {
    if (isMicMuted) {
      stopListening();
    } else if (!isAiSpeaking && isRecognitionSupported) {
      startListening();
    }
  }, [
    isAiSpeaking,
    isMicMuted,
    isRecognitionSupported,
    startListening,
    stopListening,
  ]);

  // Natural conversational silence detection
  useEffect(() => {
    if (isAiSpeaking || aiStatus !== "listening") {
      clearSilenceTimer();
      return;
    }

    const isActivelySpeaking =
      (!isMicMuted && audioLevel > 16) || interimTranscript.trim().length > 0;

    if (isActivelySpeaking || combinedAnswer.length > 0) {
      hasSpokenThisTurnRef.current = true;
    }

    if (hasSpokenThisTurnRef.current && !isActivelySpeaking) {
      clearSilenceTimer();
      silenceTimerRef.current = window.setTimeout(() => {
        advanceConversation();
      }, 2600);
    } else if (isActivelySpeaking) {
      clearSilenceTimer();
    }

    return () => clearSilenceTimer();
  }, [
    advanceConversation,
    aiStatus,
    audioLevel,
    clearSilenceTimer,
    combinedAnswer.length,
    interimTranscript,
    isAiSpeaking,
    isMicMuted,
  ]);

  const handleConfirmEnd = () => {
    setConfirmEndOpen(false);
    const nextEntries = saveCurrentAnswer();
    finishSession(nextEntries);
  };

  const isWarningTime = secondsLeft <= 120 && secondsLeft > 30;
  const isCriticalTime = secondsLeft <= 30;

  return (
    <div className="flex min-h-dvh flex-col bg-zinc-950 text-zinc-100">
      {/* Minimal Call Header */}
      <header className="flex items-center justify-between gap-3 border-b border-white/10 bg-zinc-900/80 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 rounded-md bg-rose-500/15 px-2 py-0.5 text-xs font-medium text-rose-400">
            <span className="size-1.5 animate-pulse rounded-full bg-rose-500" />
            LIVE
          </div>
          <span className="text-sm font-medium capitalize text-zinc-200">
            {config.track.replace("-", " ")} Interview
          </span>
        </div>

        <div
          className={cn(
            "flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-sm font-medium",
            isCriticalTime
              ? "border-rose-500/50 bg-rose-500/20 text-rose-300"
              : isWarningTime
                ? "border-amber-500/50 bg-amber-500/20 text-amber-300"
                : "border-white/10 bg-black/40 text-zinc-200"
          )}
        >
          <Clock className="size-3.5" />
          {formatTimer(secondsLeft)}
        </div>
      </header>

      {/* Main Stage: Left = AI Interviewer, Right = User Video */}
      <div className="grid flex-1 grid-cols-1 gap-4 p-4 sm:p-6 md:grid-cols-2">
        <AiInterviewerTile
          name={persona.name}
          role={persona.role}
          status={isAiSpeaking ? "speaking" : aiStatus}
          currentCaption={currentPrompt}
          showCaptions={showCaptions}
          isVoiceEnabled={isVoiceEnabled}
          onToggleVoice={() => {
            const next = !isVoiceEnabled;
            setIsVoiceEnabled(next);
            if (!next) stopSpeaking();
          }}
        />

        <UserVideoTile
          stream={stream}
          isCameraOn={isCameraOn}
          isMicMuted={isMicMuted}
          audioLevel={audioLevel}
          liveTranscriptPreview={combinedAnswer}
          showCaptions={showCaptions}
        />
      </div>

      {/* Bottom Call Control Bar */}
      <footer className="border-t border-white/10 bg-zinc-900/90 px-4 py-3">
        <div className="mx-auto flex max-w-4xl items-center justify-center gap-2.5">
          <Button
            type="button"
            size="icon"
            variant={isMicMuted ? "destructive" : "secondary"}
            onClick={onToggleMic}
            className="size-10 rounded-full"
            title={isMicMuted ? "Unmute mic" : "Mute mic"}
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
            className="size-10 rounded-full"
            title={isCameraOn ? "Turn camera off" : "Turn camera on"}
          >
            {isCameraOn ? (
              <Video className="size-4" />
            ) : (
              <VideoOff className="size-4" />
            )}
          </Button>

          <Button
            type="button"
            size="icon"
            variant={showCaptions ? "default" : "secondary"}
            onClick={() => setShowCaptions((p) => !p)}
            className="size-10 rounded-full"
            title="Toggle captions"
          >
            <Captions className="size-4" />
          </Button>

          <div className="mx-1 h-6 w-px bg-white/10" />

          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={() => setConfirmEndOpen(true)}
            className="gap-1.5 rounded-full px-4"
          >
            <PhoneOff className="size-4" />
            End Call
          </Button>
        </div>
      </footer>

      <Dialog open={confirmEndOpen} onOpenChange={setConfirmEndOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Leave the interview?</DialogTitle>
            <DialogDescription>
              Ending the call now will save your session and take you to your
              feedback review.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmEndOpen(false)}>
              Stay in Call
            </Button>
            <Button variant="destructive" onClick={handleConfirmEnd}>
              End Call
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
