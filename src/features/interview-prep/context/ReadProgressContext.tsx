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

const STORAGE_KEY_PREFIX = "interview_qna_read_";

type ReadMap = Record<string, string>;

interface ReadProgressContextValue {
  readMap: ReadMap;
  readIds: Set<string>;
  isRead: (questionId: string) => boolean;
  toggleRead: (questionId: string) => boolean;
  markAsRead: (questionId: string) => boolean;
  resetProgress: () => void;
}

const ReadProgressContext = createContext<ReadProgressContextValue | null>(null);

function getStorageKey(userId: string): string {
  return `${STORAGE_KEY_PREFIX}${userId}`;
}

function readStoredProgress(userId: string): ReadMap {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed as ReadMap;
  } catch {
    return {};
  }
}

function writeStoredProgress(userId: string, map: ReadMap): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(getStorageKey(userId), JSON.stringify(map));
}

/**
 * Tracks per-user question read progress in localStorage.
 * Designed behind a minimal interface so it can be swapped for backend API
 * persistence without changing consumer components.
 */
export function ReadProgressProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [readMap, setReadMap] = useState<ReadMap>({});

  useEffect(() => {
    const nextMap = user ? readStoredProgress(user.id) : {};
    queueMicrotask(() => {
      setReadMap(nextMap);
    });
  }, [user]);

  const readIds = useMemo(() => new Set(Object.keys(readMap)), [readMap]);

  const isRead = useCallback(
    (questionId: string) => Object.prototype.hasOwnProperty.call(readMap, questionId),
    [readMap]
  );

  const toggleRead = useCallback(
    (questionId: string): boolean => {
      if (!user) return false;
      setReadMap((prev) => {
        const next = { ...prev };
        if (Object.prototype.hasOwnProperty.call(next, questionId)) {
          delete next[questionId];
        } else {
          next[questionId] = new Date().toISOString();
        }
        writeStoredProgress(user.id, next);
        return next;
      });
      return true;
    },
    [user]
  );

  const markAsRead = useCallback(
    (questionId: string): boolean => {
      if (!user) return false;
      setReadMap((prev) => {
        if (Object.prototype.hasOwnProperty.call(prev, questionId)) {
          return prev;
        }
        const next = { ...prev, [questionId]: new Date().toISOString() };
        writeStoredProgress(user.id, next);
        return next;
      });
      return true;
    },
    [user]
  );

  const resetProgress = useCallback(() => {
    if (!user) return;
    setReadMap({});
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(getStorageKey(user.id));
    }
  }, [user]);

  const value = useMemo<ReadProgressContextValue>(
    () => ({
      readMap,
      readIds,
      isRead,
      toggleRead,
      markAsRead,
      resetProgress,
    }),
    [readMap, readIds, isRead, toggleRead, markAsRead, resetProgress]
  );

  return (
    <ReadProgressContext.Provider value={value}>
      {children}
    </ReadProgressContext.Provider>
  );
}

export function useReadProgress(): ReadProgressContextValue {
  const ctx = useContext(ReadProgressContext);
  if (!ctx) {
    throw new Error("useReadProgress must be used within a ReadProgressProvider");
  }
  return ctx;
}
