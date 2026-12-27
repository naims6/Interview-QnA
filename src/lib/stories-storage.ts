import { getStoryBySlug } from "@/data/stories/seed";
import type { StoryComment, StoryEngagementState } from "@/data/stories/types";

const VIEWS_KEY = "career_track_story_views_v1";
const SESSION_VIEWED_KEY = "career_track_story_session_viewed_v1";
const LOVES_COUNT_KEY = "career_track_story_loves_delta_v1";
const USER_LOVES_KEY = "career_track_story_user_loves_v1";
const COMMENTS_KEY = "career_track_story_comments_v1";

const listeners = new Set<() => void>();
const snapshotCache = new Map<string, StoryEngagementState>();
const serverSnapshotCache = new Map<string, StoryEngagementState>();

function notifyListeners() {
  snapshotCache.clear();
  for (const listener of listeners) {
    listener();
  }
}

export function subscribeStoryEngagement(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function readJsonMap<T>(storage: Storage | undefined, key: string, fallback: T): T {
  if (!storage) return fallback;
  try {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJsonMap(storage: Storage | undefined, key: string, value: unknown): void {
  if (!storage) return;
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in client-only preview mode.
  }
}

export function getServerStoryEngagement(slug: string): StoryEngagementState {
  const cached = serverSnapshotCache.get(slug);
  if (cached) return cached;

  const story = getStoryBySlug(slug);
  const snapshot: StoryEngagementState = {
    views: story?.initialViews ?? 0,
    loves: story?.initialLoves ?? 0,
    isLoved: false,
    comments: story?.initialComments ?? [],
  };
  serverSnapshotCache.set(slug, snapshot);
  return snapshot;
}

export function getStoryEngagement(
  slug: string,
  userId?: string | null
): StoryEngagementState {
  if (typeof window === "undefined") {
    return getServerStoryEngagement(slug);
  }

  const cacheKey = `${slug}::${userId ?? ""}`;
  const cached = snapshotCache.get(cacheKey);
  if (cached) return cached;

  const story = getStoryBySlug(slug);
  const baseViews = story?.initialViews ?? 0;
  const baseLoves = story?.initialLoves ?? 0;
  const baseComments = story?.initialComments ?? [];

  const viewDeltas = readJsonMap<Record<string, number>>(
    window.localStorage,
    VIEWS_KEY,
    {}
  );
  const loveDeltas = readJsonMap<Record<string, number>>(
    window.localStorage,
    LOVES_COUNT_KEY,
    {}
  );
  const userLovesMap = readJsonMap<Record<string, string[]>>(
    window.localStorage,
    USER_LOVES_KEY,
    {}
  );
  const storedCommentsMap = readJsonMap<Record<string, StoryComment[]>>(
    window.localStorage,
    COMMENTS_KEY,
    {}
  );

  const userLovedSlugs = userId ? userLovesMap[userId] ?? [] : [];
  const customComments = storedCommentsMap[slug] ?? [];

  const snapshot: StoryEngagementState = {
    views: baseViews + (viewDeltas[slug] ?? 0),
    loves: Math.max(0, baseLoves + (loveDeltas[slug] ?? 0)),
    isLoved: userId ? userLovedSlugs.includes(slug) : false,
    comments: [...customComments, ...baseComments],
  };

  snapshotCache.set(cacheKey, snapshot);
  return snapshot;
}

export function recordStoryView(slug: string): number {
  const story = getStoryBySlug(slug);
  if (!story || story.status !== "published" || typeof window === "undefined") {
    return story?.initialViews ?? 0;
  }

  const sessionViewed = readJsonMap<Record<string, boolean>>(
    window.sessionStorage,
    SESSION_VIEWED_KEY,
    {}
  );

  const viewDeltas = readJsonMap<Record<string, number>>(
    window.localStorage,
    VIEWS_KEY,
    {}
  );

  if (!sessionViewed[slug]) {
    sessionViewed[slug] = true;
    viewDeltas[slug] = (viewDeltas[slug] ?? 0) + 1;
    writeJsonMap(window.sessionStorage, SESSION_VIEWED_KEY, sessionViewed);
    writeJsonMap(window.localStorage, VIEWS_KEY, viewDeltas);
    notifyListeners();
  }

  return story.initialViews + (viewDeltas[slug] ?? 0);
}

export function toggleStoryLove(
  slug: string,
  userId: string
): { loves: number; isLoved: boolean } {
  const story = getStoryBySlug(slug);
  const baseLoves = story?.initialLoves ?? 0;

  if (typeof window === "undefined") {
    return { loves: baseLoves, isLoved: false };
  }

  const loveDeltas = readJsonMap<Record<string, number>>(
    window.localStorage,
    LOVES_COUNT_KEY,
    {}
  );
  const userLovesMap = readJsonMap<Record<string, string[]>>(
    window.localStorage,
    USER_LOVES_KEY,
    {}
  );

  const currentUserLoves = userLovesMap[userId] ?? [];
  const alreadyLoved = currentUserLoves.includes(slug);

  const nextUserLoves = alreadyLoved
    ? currentUserLoves.filter((item) => item !== slug)
    : [...currentUserLoves, slug];

  const nextDelta = (loveDeltas[slug] ?? 0) + (alreadyLoved ? -1 : 1);

  userLovesMap[userId] = nextUserLoves;
  loveDeltas[slug] = nextDelta;

  writeJsonMap(window.localStorage, USER_LOVES_KEY, userLovesMap);
  writeJsonMap(window.localStorage, LOVES_COUNT_KEY, loveDeltas);
  notifyListeners();

  return {
    loves: Math.max(0, baseLoves + nextDelta),
    isLoved: !alreadyLoved,
  };
}

export function addStoryComment(
  slug: string,
  authorId: string,
  authorName: string,
  content: string
): StoryComment[] {
  const story = getStoryBySlug(slug);
  const baseComments = story?.initialComments ?? [];

  const newComment: StoryComment = {
    id: `${slug}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    storySlug: slug,
    authorId,
    authorName,
    content: content.trim(),
    createdAt: new Date().toISOString(),
  };

  if (typeof window === "undefined") {
    return [newComment, ...baseComments];
  }

  const storedCommentsMap = readJsonMap<Record<string, StoryComment[]>>(
    window.localStorage,
    COMMENTS_KEY,
    {}
  );

  const existing = storedCommentsMap[slug] ?? [];
  const updated = [newComment, ...existing];
  storedCommentsMap[slug] = updated;
  writeJsonMap(window.localStorage, COMMENTS_KEY, storedCommentsMap);
  notifyListeners();

  return [...updated, ...baseComments];
}
