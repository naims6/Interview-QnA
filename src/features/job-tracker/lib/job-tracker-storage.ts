import type { JobApplication } from "@/features/job-tracker/data/types";
import { getSeedApplicationsForUser } from "@/features/job-tracker/data/seed";

const STORAGE_KEY_PREFIX = "interview_qna_job_applications_";

function getStorageKey(userId: string): string {
  return `${STORAGE_KEY_PREFIX}${userId}`;
}

export function readUserApplications(userId: string): JobApplication[] {
  if (typeof window === "undefined" || !userId) return [];

  const key = getStorageKey(userId);
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      const seeded = getSeedApplicationsForUser(userId);
      if (seeded.length > 0) {
        window.localStorage.setItem(key, JSON.stringify(seeded));
      }
      return seeded;
    }
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as JobApplication[]) : [];
  } catch {
    return [];
  }
}

export function writeUserApplications(
  userId: string,
  applications: JobApplication[]
): void {
  if (typeof window === "undefined" || !userId) return;
  try {
    window.localStorage.setItem(
      getStorageKey(userId),
      JSON.stringify(applications)
    );
  } catch {
    // Ignore storage quota errors in demo mode.
  }
}
