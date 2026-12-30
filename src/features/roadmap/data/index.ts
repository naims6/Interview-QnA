import { aiEngineerRoadmap } from "./ai-engineer";
import { devopsRoadmap } from "./devops";
import { fullstackRoadmap } from "./fullstack";
import type {
  RoadmapLevel,
  RoadmapNode,
  RoadmapTrack,
  RoadmapTrackId,
  TopicDetail,
} from "./types";

export type {
  CustomRoadmapTrack,
  NodeIconKey,
  RoadmapAccent,
  RoadmapEdge,
  RoadmapLevel,
  RoadmapNode,
  RoadmapResource,
  RoadmapTrack,
  RoadmapTrackId,
  StackChoiceGroup,
  StackChoiceOption,
  TopicDetail,
} from "./types";

export function getSubtopicsForTopic(
  topicDetails: TopicDetail[] | undefined,
  topicTitle: string
): string[] {
  const match = topicDetails?.find((d) => d.title === topicTitle);
  return match?.subtopics ?? match?.keyConcepts ?? [];
}

export function addSubtopicsToDetails(
  topicDetails: TopicDetail[] | undefined,
  topicTitle: string,
  rawSubtopics: string
): TopicDetail[] {
  const incoming = rawSubtopics
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const current = [...(topicDetails ?? [])];
  if (incoming.length === 0) return current;

  const idx = current.findIndex((d) => d.title === topicTitle);
  if (idx === -1) {
    return [...current, { title: topicTitle, subtopics: incoming }];
  }

  const existing = current[idx];
  const merged = [...(existing.subtopics ?? existing.keyConcepts ?? [])];
  for (const item of incoming) {
    if (!merged.includes(item)) merged.push(item);
  }
  current[idx] = { ...existing, subtopics: merged };
  return current;
}

export function removeSubtopicFromDetails(
  topicDetails: TopicDetail[] | undefined,
  topicTitle: string,
  subtopicToRemove: string
): TopicDetail[] {
  return (topicDetails ?? [])
    .map((d) => {
      if (d.title !== topicTitle) return d;
      const nextSubs = (d.subtopics ?? d.keyConcepts ?? []).filter(
        (s) => s !== subtopicToRemove
      );
      return { ...d, subtopics: nextSubs };
    })
    .filter((d) => (d.subtopics?.length ?? d.keyConcepts?.length ?? 0) > 0);
}

export function removeTopicDetailsEntry(
  topicDetails: TopicDetail[] | undefined,
  topicTitle: string
): TopicDetail[] {
  return (topicDetails ?? []).filter((d) => d.title !== topicTitle);
}

export const ROADMAP_TRACKS: RoadmapTrack[] = [
  fullstackRoadmap,
  aiEngineerRoadmap,
  devopsRoadmap,
];

const TRACK_MAP: Record<RoadmapTrackId, RoadmapTrack> = {
  fullstack: fullstackRoadmap,
  "ai-engineer": aiEngineerRoadmap,
  devops: devopsRoadmap,
};

export function isValidRoadmapTrackId(id: string): id is RoadmapTrackId {
  return id === "fullstack" || id === "ai-engineer" || id === "devops";
}

export function getRoadmapTrack(id: RoadmapTrackId): RoadmapTrack {
  return TRACK_MAP[id];
}

export function getTopicKey(nodeId: string, topic: string): string {
  return `${nodeId}::${topic}`;
}

export function getDefaultStackSelections(
  track: RoadmapTrack
): Record<string, string> {
  const defaults: Record<string, string> = {};
  for (const group of track.stackChoices ?? []) {
    defaults[group.id] = group.defaultOptionId;
  }
  return defaults;
}

export function getActiveTrackNodes(
  track: RoadmapTrack,
  stackSelections?: Record<string, string>
): RoadmapNode[] {
  if (!track.stackChoices || track.stackChoices.length === 0) {
    return track.nodes;
  }
  const defaults = getDefaultStackSelections(track);
  return track.nodes.filter((node) => {
    if (!node.choiceGroup) return true;
    const selected = stackSelections?.[node.choiceGroup] ?? defaults[node.choiceGroup];
    return !selected || node.stackOption === selected;
  });
}

export function getTrackProgress(
  track: RoadmapTrack,
  isNodeLearned: (node: RoadmapNode) => boolean,
  stackSelections?: Record<string, string>
): { completed: number; total: number; percentage: number } {
  const activeNodes = getActiveTrackNodes(track, stackSelections);
  const total = activeNodes.length;
  if (total === 0) return { completed: 0, total: 0, percentage: 0 };

  let completed = 0;
  for (const node of activeNodes) {
    if (isNodeLearned(node)) {
      completed += 1;
    }
  }

  return {
    completed,
    total,
    percentage: Math.round((completed / total) * 100),
  };
}

export function getNodeLevel(node: RoadmapNode): number {
  return node.level ?? Math.max(1, Math.ceil(node.step / 2));
}

export function getTrackLevels(track: RoadmapTrack): RoadmapLevel[] {
  if (track.levels && track.levels.length > 0) {
    return [...track.levels].sort((a, b) => a.level - b.level);
  }

  const levelNumbers = Array.from(
    new Set(track.nodes.map((node) => getNodeLevel(node)))
  ).sort((a, b) => a - b);

  return levelNumbers.map((lvl) => ({
    level: lvl,
    slug: `level-${lvl}`,
    title: `Level ${lvl}`,
    summary: `Stage ${lvl} technologies and core concepts for ${track.title}.`,
  }));
}

export function getNodesForLevel(
  track: RoadmapTrack,
  levelNumber: number,
  stackSelections?: Record<string, string>
): RoadmapNode[] {
  return getActiveTrackNodes(track, stackSelections)
    .filter((node) => getNodeLevel(node) === levelNumber)
    .sort((a, b) => a.step - b.step);
}

export function getLevelProgress(
  track: RoadmapTrack,
  levelNumber: number,
  getNodeProgress: (node: RoadmapNode) => {
    completed: number;
    total: number;
    isComplete: boolean;
  },
  stackSelections?: Record<string, string>
): {
  completedTopics: number;
  totalTopics: number;
  completedNodes: number;
  totalNodes: number;
  percentage: number;
  isComplete: boolean;
} {
  const nodes = getNodesForLevel(track, levelNumber, stackSelections);
  if (nodes.length === 0) {
    return {
      completedTopics: 0,
      totalTopics: 0,
      completedNodes: 0,
      totalNodes: 0,
      percentage: 0,
      isComplete: false,
    };
  }

  let completedTopics = 0;
  let totalTopics = 0;
  let completedNodes = 0;

  for (const node of nodes) {
    const p = getNodeProgress(node);
    completedTopics += p.completed;
    totalTopics += p.total;
    if (p.isComplete) completedNodes += 1;
  }

  return {
    completedTopics,
    totalTopics,
    completedNodes,
    totalNodes: nodes.length,
    percentage:
      totalTopics > 0 ? Math.round((completedTopics / totalTopics) * 100) : 0,
    isComplete: completedNodes === nodes.length,
  };
}

export interface SerialLockState {
  isLocked: boolean;
  hasLaterProgress: boolean;
  lockReason: string | null;
}

type NodeProgressGetter = (node: RoadmapNode) => {
  completed: number;
  total: number;
  isComplete: boolean;
};

/**
 * Returns active nodes ordered serially by level order, then step number.
 */
export function getOrderedActiveNodes(
  track: RoadmapTrack,
  stackSelections?: Record<string, string>
): RoadmapNode[] {
  const levels = getTrackLevels(track);
  const ordered: RoadmapNode[] = [];
  for (const lvl of levels) {
    ordered.push(...getNodesForLevel(track, lvl.level, stackSelections));
  }
  return ordered;
}

/**
 * Determines whether a level is locked for progress (previous non-empty level incomplete)
 * and whether any later level already has recorded progress.
 */
export function getLevelLockState(
  track: RoadmapTrack,
  levelNumber: number,
  getNodeProgress: NodeProgressGetter,
  stackSelections?: Record<string, string>
): SerialLockState {
  const levels = getTrackLevels(track);
  const idx = levels.findIndex((l) => l.level === levelNumber);
  if (idx === -1) {
    return { isLocked: false, hasLaterProgress: false, lockReason: null };
  }

  let lockReason: string | null = null;
  for (let i = 0; i < idx; i++) {
    const prev = levels[i];
    const progress = getLevelProgress(
      track,
      prev.level,
      getNodeProgress,
      stackSelections
    );
    if (progress.totalNodes > 0 && !progress.isComplete) {
      lockReason = `Complete Level ${prev.level} to unlock`;
      break;
    }
  }

  let hasLaterProgress = false;
  for (let i = idx + 1; i < levels.length; i++) {
    const next = levels[i];
    const progress = getLevelProgress(
      track,
      next.level,
      getNodeProgress,
      stackSelections
    );
    if (progress.completedTopics > 0 || progress.completedNodes > 0) {
      hasLaterProgress = true;
      break;
    }
  }

  return {
    isLocked: lockReason !== null,
    hasLaterProgress,
    lockReason,
  };
}

/**
 * Determines whether a step/node is locked for progress (any previous step incomplete)
 * and whether any later step already has recorded progress.
 */
export function getNodeLockState(
  track: RoadmapTrack,
  node: RoadmapNode,
  getNodeProgress: NodeProgressGetter,
  stackSelections?: Record<string, string>
): SerialLockState {
  const ordered = getOrderedActiveNodes(track, stackSelections);
  const idx = ordered.findIndex((n) => n.id === node.id);
  if (idx === -1) {
    return { isLocked: false, hasLaterProgress: false, lockReason: null };
  }

  let lockReason: string | null = null;
  const nodeLevel = getNodeLevel(node);
  const levelLock = getLevelLockState(
    track,
    nodeLevel,
    getNodeProgress,
    stackSelections
  );
  if (levelLock.isLocked) {
    lockReason = levelLock.lockReason;
  } else {
    for (let i = 0; i < idx; i++) {
      const prev = ordered[i];
      if (!getNodeProgress(prev).isComplete) {
        const stepLabel = String(prev.step).padStart(2, "0");
        lockReason = `Complete Step ${stepLabel} to unlock`;
        break;
      }
    }
  }

  let hasLaterProgress = false;
  for (let i = idx + 1; i < ordered.length; i++) {
    if (getNodeProgress(ordered[i]).completed > 0) {
      hasLaterProgress = true;
      break;
    }
  }

  return {
    isLocked: lockReason !== null,
    hasLaterProgress,
    lockReason,
  };
}
