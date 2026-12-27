"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { useAuth } from "@/context/AuthContext";
import {
  addStoryComment,
  getServerStoryEngagement,
  getStoryEngagement,
  recordStoryView,
  subscribeStoryEngagement,
  toggleStoryLove,
} from "@/lib/stories-storage";

export function useStoryEngagement(slug: string, trackView = false) {
  const { user, isAuthenticated } = useAuth();
  const userId = user?.id;

  const engagement = useSyncExternalStore(
    subscribeStoryEngagement,
    () => getStoryEngagement(slug, userId),
    () => getServerStoryEngagement(slug)
  );

  useEffect(() => {
    if (trackView) {
      recordStoryView(slug);
    }
  }, [slug, trackView]);

  const handleToggleLove = useCallback((): boolean => {
    if (!isAuthenticated || !user) {
      return false;
    }
    toggleStoryLove(slug, user.id);
    return true;
  }, [isAuthenticated, slug, user]);

  const handleAddComment = useCallback(
    (content: string): boolean => {
      if (!isAuthenticated || !user || !content.trim()) {
        return false;
      }
      addStoryComment(slug, user.id, user.name, content);
      return true;
    },
    [isAuthenticated, slug, user]
  );

  return {
    ...engagement,
    isAuthenticated,
    toggleLove: handleToggleLove,
    addComment: handleAddComment,
  };
}
