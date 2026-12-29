"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { AppHeader } from "@/components/AppHeader";
import { selectQuestionsForSession } from "../data/questionBank";
import { useMediaDevices } from "../hooks/useMediaDevices";
import {
  evaluateInterview,
  getReportHistoryServerSnapshot,
  loadReportHistory,
  saveReportToHistory,
  subscribeReportHistory,
} from "../lib/evaluator";
import type {
  AnswerEntry,
  InterviewConfig,
  InterviewQuestion,
  InterviewStage,
} from "../types";
import { GreenRoomLobby } from "./GreenRoomLobby";
import { InterviewRoom } from "./InterviewRoom";
import { InterviewSetup } from "./InterviewSetup";

const DEFAULT_CONFIG: InterviewConfig = {
  duration: 15,
  track: "fullstack",
  focusPrompt: "",
  level: "mid",
  persona: "standard",
};

export function MockInterviewWorkspace() {
  const router = useRouter();
  const [stage, setStage] = useState<Exclude<InterviewStage, "report">>(
    "setup"
  );
  const [config, setConfig] = useState<InterviewConfig>(DEFAULT_CONFIG);
  const [questions, setQuestions] = useState<InterviewQuestion[]>([]);
  const savedReports = useSyncExternalStore(
    subscribeReportHistory,
    loadReportHistory,
    getReportHistoryServerSnapshot
  );

  const media = useMediaDevices();

  const handleContinueFromSetup = (nextConfig: InterviewConfig) => {
    setConfig(nextConfig);
    setQuestions(selectQuestionsForSession(nextConfig));
    setStage("lobby");
  };

  const handleBackToSetup = () => {
    media.stopAllMedia();
    setStage("setup");
  };

  const handleJoinRoom = () => {
    if (questions.length === 0) {
      setQuestions(selectQuestionsForSession(config));
    }
    setStage("room");
  };

  const handleCompleteInterview = (
    entries: AnswerEntry[],
    durationUsedSeconds: number
  ) => {
    media.stopAllMedia();
    const report = evaluateInterview(
      config,
      questions,
      entries,
      durationUsedSeconds
    );
    saveReportToHistory(report);
    router.push(`/mock-interview/review/${encodeURIComponent(report.id)}`);
  };

  if (stage === "room") {
    return (
      <InterviewRoom
        config={config}
        questions={questions}
        stream={media.stream}
        isCameraOn={media.isCameraOn}
        isMicMuted={media.isMicMuted}
        audioLevel={media.audioLevel}
        onToggleCamera={media.toggleCamera}
        onToggleMic={media.toggleMic}
        onCompleteInterview={handleCompleteInterview}
      />
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <AppHeader sticky maxWidthClass="max-w-5xl" />

      <main className="flex-1">
        {stage === "setup" && (
          <InterviewSetup
            initialConfig={config}
            savedCount={savedReports.length}
            onContinue={handleContinueFromSetup}
          />
        )}

        {stage === "lobby" && (
          <GreenRoomLobby
            config={config}
            stream={media.stream}
            permissionStatus={media.permissionStatus}
            errorMessage={media.errorMessage}
            isCameraOn={media.isCameraOn}
            isMicMuted={media.isMicMuted}
            audioLevel={media.audioLevel}
            videoDevices={media.videoDevices}
            audioDevices={media.audioDevices}
            selectedVideoId={media.selectedVideoId}
            selectedAudioId={media.selectedAudioId}
            onRequestMedia={() => media.requestMedia()}
            onToggleCamera={media.toggleCamera}
            onToggleMic={media.toggleMic}
            onSelectVideo={media.selectVideoDevice}
            onSelectAudio={media.selectAudioDevice}
            onBack={handleBackToSetup}
            onJoinRoom={handleJoinRoom}
          />
        )}
      </main>
    </div>
  );
}
