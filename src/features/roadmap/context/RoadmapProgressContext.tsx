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
  isValidRoadmapTrackId,
  type RoadmapNode,
  type RoadmapTrack,
} from "@/features/roadmap/data";

const STORAGE_KEY_PREFIX = "career_track_roadmap_topics_";
const NODE_SELF_TOPIC = "__node__";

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
  setNodesLearned: (nodes: RoadmapNode[], learned: boolean) => boolean;
  resetTrackProgress: (trackOrId: string | RoadmapTrack) => void;
  clearNodesProgress: (nodeIds: string[]) => void;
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
      if (node.topics.length === 0) {
        const done = Object.prototype.hasOwnProperty.call(
          learnedMap,
          getTopicKey(node.id, NODE_SELF_TOPIC)
        );
        return { completed: done ? 1 : 0, total: 1, isComplete: done };
      }

      const total = node.topics.length;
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
      const keys =
        node.topics.length > 0
          ? node.topics.map((topic) => getTopicKey(node.id, topic))
          : [getTopicKey(node.id, NODE_SELF_TOPIC)];

      setLearnedMap((prev) => {
        const next = { ...prev };
        const allLearned = keys.every((key) =>
          Object.prototype.hasOwnProperty.call(next, key)
        );

        if (allLearned) {
          for (const key of keys) {
            delete next[key];
          }
        } else {
          const now = new Date().toISOString();
          for (const key of keys) {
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

  const setNodesLearned = useCallback(
    (nodes: RoadmapNode[], learned: boolean): boolean => {
      if (!user || nodes.length === 0) return false;
      const keys = nodes.flatMap((node) =>
        node.topics.length > 0
          ? node.topics.map((topic) => getTopicKey(node.id, topic))
          : [getTopicKey(node.id, NODE_SELF_TOPIC)]
      );

      setLearnedMap((prev) => {
        const next = { ...prev };
        if (learned) {
          const now = new Date().toISOString();
          for (const key of keys) {
            if (!Object.prototype.hasOwnProperty.call(next, key)) {
              next[key] = now;
            }
          }
        } else {
          for (const key of keys) {
            delete next[key];
          }
        }
        writeStoredProgress(user.id, next);
        return next;
      });
      return true;
    },
    [user]
  );

  const clearNodesProgress = useCallback(
    (nodeIds: string[]) => {
      if (!user || nodeIds.length === 0) return;
      const nodeIdSet = new Set(nodeIds);
      setLearnedMap((prev) => {
        const next: LearnedTopicsMap = {};
        for (const [key, value] of Object.entries(prev)) {
          const nodeId = key.split("::")[0];
          if (!nodeIdSet.has(nodeId)) {
            next[key] = value;
          }
        }
        writeStoredProgress(user.id, next);
        return next;
      });
    },
    [user]
  );

  const resetTrackProgress = useCallback(
    (trackOrId: string | RoadmapTrack) => {
      if (!user) return;
      let nodes: RoadmapNode[] = [];
      if (typeof trackOrId === "string") {
        if (!isValidRoadmapTrackId(trackOrId)) return;
        nodes = getRoadmapTrack(trackOrId).nodes;
      } else {
        nodes = trackOrId.nodes;
      }
      clearNodesProgress(nodes.map((node) => node.id));
    },
    [user, clearNodesProgress]
  );

  const value = useMemo(
    () => ({
      isTopicLearned,
      getNodeProgress,
      isNodeLearned,
      toggleTopic,
      toggleNode,
      setNodesLearned,
      resetTrackProgress,
      clearNodesProgress,
    }),
    [
      isTopicLearned,
      getNodeProgress,
      isNodeLearned,
      toggleTopic,
      toggleNode,
      setNodesLearned,
      resetTrackProgress,
      clearNodesProgress,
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
