"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "@/features/auth/context/AuthContext";
import {
  getRoadmapTrack,
  getTopicKey,
  type RoadmapNode,
  type RoadmapTrackId,
} from "@/features/roadmap/data";

const STORAGE_KEY_PREFIX = "career_track_roadmap_topics_";

type LearnedTopicsMap = Record<string, string>;

interface NodeProgress {
  completed: number;
  total: number;
  isComplete: boolean;
}

interface RoadmapProgressContextValue {
  isTopicLearned: (nodeId: string, topic: string) => boolean;
  getNodeProgress: (node: RoadmapNode) => NodeProgress;
  isNodeLearned: (node: RoadmapNode) => boolean;
  toggleTopic: (nodeId: string, topic: string) => boolean;
  toggleNode: (node: RoadmapNode) => boolean;
  resetTrackProgress: (trackId: RoadmapTrackId) => void;
}

const RoadmapProgressContext =
  createContext<RoadmapProgressContextValue | null>(null);

function getStorageKey(userId: string): string {
  return `${STORAGE_KEY_PREFIX}${userId}`;
}

function readStoredProgress(userId: string): LearnedTopicsMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed as LearnedTopicsMap;
  } catch {
    return {};
  }
}

function writeStoredProgress(userId: string, map: LearnedTopicsMap): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(getStorageKey(userId), JSON.stringify(map));
}

/**
 * Tracks per-user roadmap subtopic & node completion in localStorage.
 */
export function RoadmapProgressProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [learnedMap, setLearnedMap] = useState<LearnedTopicsMap>({});

  useEffect(() => {
    const nextMap = user ? readStoredProgress(user.id) : {};
    queueMicrotask(() => {
      setLearnedMap(nextMap);
    });
  }, [user]);

  const isTopicLearned = useCallback(
    (nodeId: string, topic: string) =>
      Object.prototype.hasOwnProperty.call(
        learnedMap,
        getTopicKey(nodeId, topic)
      ),
    [learnedMap]
  );

  const getNodeProgress = useCallback(
    (node: RoadmapNode): NodeProgress => {
      const total = node.topics.length;
      if (total === 0) return { completed: 0, total: 0, isComplete: false };
      let completed = 0;
      for (const topic of node.topics) {
        if (
          Object.prototype.hasOwnProperty.call(
            learnedMap,
            getTopicKey(node.id, topic)
          )
        ) {
          completed += 1;
        }
      }
      return {
        completed,
        total,
        isComplete: completed === total,
      };
    },
    [learnedMap]
  );

  const isNodeLearned = useCallback(
    (node: RoadmapNode) => getNodeProgress(node).isComplete,
    [getNodeProgress]
  );

  const toggleTopic = useCallback(
    (nodeId: string, topic: string): boolean => {
      if (!user) return false;
      const key = getTopicKey(nodeId, topic);
      setLearnedMap((prev) => {
        const next = { ...prev };
        if (Object.prototype.hasOwnProperty.call(next, key)) {
          delete next[key];
        } else {
          next[key] = new Date().toISOString();
        }
        writeStoredProgress(user.id, next);
        return next;
      });
      return true;
    },
    [user]
  );

  const toggleNode = useCallback(
    (node: RoadmapNode): boolean => {
      if (!user) return false;
      setLearnedMap((prev) => {
        const next = { ...prev };
        const allLearned =
          node.topics.length > 0 &&
          node.topics.every((topic) =>
            Object.prototype.hasOwnProperty.call(
              next,
              getTopicKey(node.id, topic)
            )
          );

        if (allLearned) {
          for (const topic of node.topics) {
            delete next[getTopicKey(node.id, topic)];
          }
        } else {
          const now = new Date().toISOString();
          for (const topic of node.topics) {
            const key = getTopicKey(node.id, topic);
            if (!Object.prototype.hasOwnProperty.call(next, key)) {
              next[key] = now;
            }
          }
        }
        writeStoredProgress(user.id, next);
        return next;
      });
      return true;
    },
    [user]
  );

  const resetTrackProgress = useCallback(
    (trackId: RoadmapTrackId) => {
      if (!user) return;
      const trackNodeIds = new Set(
        getRoadmapTrack(trackId).nodes.map((node) => node.id)
      );
      setLearnedMap((prev) => {
        const next: LearnedTopicsMap = {};
        for (const [key, value] of Object.entries(prev)) {
          const nodeId = key.split("::")[0];
          if (!trackNodeIds.has(nodeId)) {
            next[key] = value;
          }
        }
        writeStoredProgress(user.id, next);
        return next;
      });
    },
    [user]
  );

  const value = useMemo(
    () => ({
      isTopicLearned,
      getNodeProgress,
      isNodeLearned,
      toggleTopic,
      toggleNode,
      resetTrackProgress,
    }),
    [
      isTopicLearned,
      getNodeProgress,
      isNodeLearned,
      toggleTopic,
      toggleNode,
      resetTrackProgress,
    ]
  );

  return (
    <RoadmapProgressContext.Provider value={value}>
      {children}
    </RoadmapProgressContext.Provider>
  );
}

export function useRoadmapProgress() {
  const ctx = useContext(RoadmapProgressContext);
  if (!ctx) {
    throw new Error(
      "useRoadmapProgress must be used inside RoadmapProgressProvider"
    );
  }
  return ctx;
}
