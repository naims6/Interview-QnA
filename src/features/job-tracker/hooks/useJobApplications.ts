"use client";

import { useCallback, useEffect, useState } from "react";
import type {
  ApplicationStatus,
  JobApplication,
  JobApplicationInput,
} from "@/features/job-tracker/data/types";
import {
  readUserApplications,
  writeUserApplications,
} from "@/features/job-tracker/lib/job-tracker-storage";

function generateApplicationId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `job-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

/**
 * Manages per-user job applications backed by localStorage.
 * Structured so storage calls can be swapped for backend API requests later.
 */
export function useJobApplications(userId: string | undefined) {
  const [applications, setApplications] = useState<JobApplication[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (!userId) {
      queueMicrotask(() => {
        setApplications([]);
        setIsLoaded(true);
      });
      return;
    }

    const stored = readUserApplications(userId);
    queueMicrotask(() => {
      setApplications(stored);
      setIsLoaded(true);
    });
  }, [userId]);

  const persist = useCallback(
    (updater: (prev: JobApplication[]) => JobApplication[]) => {
      if (!userId) return;
      setApplications((prev) => {
        const next = updater(prev);
        writeUserApplications(userId, next);
        return next;
      });
    },
    [userId]
  );

  const createApplication = useCallback(
    (input: JobApplicationInput) => {
      if (!userId) return;
      const now = new Date().toISOString();
      const newItem: JobApplication = {
        ...input,
        id: generateApplicationId(),
        userId,
        createdAt: now,
        updatedAt: now,
      };
      persist((prev) => [newItem, ...prev]);
    },
    [persist, userId]
  );

  const updateApplication = useCallback(
    (id: string, patch: Partial<JobApplicationInput>) => {
      const now = new Date().toISOString();
      persist((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, ...patch, updatedAt: now } : item
        )
      );
    },
    [persist]
  );

  const moveApplicationStatus = useCallback(
    (id: string, status: ApplicationStatus) => {
      updateApplication(id, { status });
    },
    [updateApplication]
  );

  const deleteApplication = useCallback(
    (id: string) => {
      persist((prev) => prev.filter((item) => item.id !== id));
    },
    [persist]
  );

  return {
    applications,
    isLoaded,
    createApplication,
    updateApplication,
    moveApplicationStatus,
    deleteApplication,
  };
}
