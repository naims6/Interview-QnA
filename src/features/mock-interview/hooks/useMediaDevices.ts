"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type PermissionStatus = "idle" | "requesting" | "granted" | "denied" | "unavailable";

export interface MediaDeviceOption {
  deviceId: string;
  label: string;
}

export function useMediaDevices() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [permissionStatus, setPermissionStatus] =
    useState<PermissionStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicMuted, setIsMicMuted] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);

  const [videoDevices, setVideoDevices] = useState<MediaDeviceOption[]>([]);
  const [audioDevices, setAudioDevices] = useState<MediaDeviceOption[]>([]);
  const [selectedVideoId, setSelectedVideoId] = useState<string>("");
  const [selectedAudioId, setSelectedAudioId] = useState<string>("");

  const streamRef = useRef<MediaStream | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const rafRef = useRef<number | null>(null);

  const stopAudioMeter = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setAudioLevel(0);
  }, []);

  const startAudioMeter = useCallback(
    (mediaStream: MediaStream) => {
      stopAudioMeter();
      const audioTracks = mediaStream.getAudioTracks();
      if (audioTracks.length === 0) return;

      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return;

      try {
        const ctx = new AudioCtx();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        const source = ctx.createMediaStreamSource(mediaStream);
        source.connect(analyser);
        audioCtxRef.current = ctx;

        const dataArray = new Uint8Array(analyser.frequencyBinCount);
        const tick = () => {
          analyser.getByteFrequencyData(dataArray);
          let sum = 0;
          for (let i = 0; i < dataArray.length; i++) {
            sum += dataArray[i];
          }
          const avg = sum / dataArray.length;
          const normalized = Math.min(100, Math.round((avg / 90) * 100));
          setAudioLevel(normalized);
          rafRef.current = requestAnimationFrame(tick);
        };
        tick();
      } catch {
        // Ignore Web Audio errors in restricted environments
      }
    },
    [stopAudioMeter]
  );

  const stopAllMedia = useCallback(() => {
    stopAudioMeter();
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setStream(null);
  }, [stopAudioMeter]);

  const refreshDevices = useCallback(async () => {
    if (!navigator.mediaDevices?.enumerateDevices) return;
    try {
      const devices = await navigator.mediaDevices.enumerateDevices();
      const videos = devices
        .filter((d) => d.kind === "videoinput")
        .map((d, idx) => ({
          deviceId: d.deviceId,
          label: d.label || `Camera ${idx + 1}`,
        }));
      const audios = devices
        .filter((d) => d.kind === "audioinput")
        .map((d, idx) => ({
          deviceId: d.deviceId,
          label: d.label || `Microphone ${idx + 1}`,
        }));
      setVideoDevices(videos);
      setAudioDevices(audios);
    } catch {
      // Ignore enumerate failures
    }
  }, []);

  const requestMedia = useCallback(
    async (videoId?: string, audioId?: string) => {
      if (
        typeof navigator === "undefined" ||
        !navigator.mediaDevices?.getUserMedia
      ) {
        setPermissionStatus("unavailable");
        setErrorMessage(
          "Camera and microphone access is not supported in this browser."
        );
        return;
      }

      setPermissionStatus("requesting");
      setErrorMessage(null);

      try {
        if (streamRef.current) {
          streamRef.current.getTracks().forEach((t) => t.stop());
        }

        const nextStream = await navigator.mediaDevices.getUserMedia({
          video: videoId ? { deviceId: { exact: videoId } } : true,
          audio: audioId
            ? { deviceId: { exact: audioId }, echoCancellation: true, noiseSuppression: true }
            : { echoCancellation: true, noiseSuppression: true },
        });

        streamRef.current = nextStream;
        setStream(nextStream);
        setPermissionStatus("granted");
        setIsCameraOn(true);
        setIsMicMuted(false);
        startAudioMeter(nextStream);
        await refreshDevices();
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Permission denied for camera or microphone.";
        setPermissionStatus("denied");
        setErrorMessage(message);
        setIsCameraOn(false);
      }
    },
    [refreshDevices, startAudioMeter]
  );

  const toggleCamera = useCallback(() => {
    const current = streamRef.current;
    if (!current) {
      setIsCameraOn((prev) => !prev);
      return;
    }
    const videoTracks = current.getVideoTracks();
    const nextState = !isCameraOn;
    videoTracks.forEach((track) => {
      track.enabled = nextState;
    });
    setIsCameraOn(nextState);
  }, [isCameraOn]);

  const toggleMic = useCallback(() => {
    const current = streamRef.current;
    const nextMuted = !isMicMuted;
    if (current) {
      current.getAudioTracks().forEach((track) => {
        track.enabled = !nextMuted;
      });
    }
    setIsMicMuted(nextMuted);
  }, [isMicMuted]);

  const selectVideoDevice = useCallback(
    async (deviceId: string) => {
      setSelectedVideoId(deviceId);
      await requestMedia(deviceId, selectedAudioId || undefined);
    },
    [requestMedia, selectedAudioId]
  );

  const selectAudioDevice = useCallback(
    async (deviceId: string) => {
      setSelectedAudioId(deviceId);
      await requestMedia(selectedVideoId || undefined, deviceId);
    },
    [requestMedia, selectedVideoId]
  );

  useEffect(() => {
    return () => {
      stopAllMedia();
    };
  }, [stopAllMedia]);

  return {
    stream,
    permissionStatus,
    errorMessage,
    isCameraOn,
    isMicMuted,
    audioLevel: isMicMuted ? 0 : audioLevel,
    videoDevices,
    audioDevices,
    selectedVideoId,
    selectedAudioId,
    requestMedia,
    stopAllMedia,
    toggleCamera,
    toggleMic,
    selectVideoDevice,
    selectAudioDevice,
  };
}
