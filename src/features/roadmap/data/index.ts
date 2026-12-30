import { aiEngineerRoadmap } from "./ai-engineer";
import { devopsRoadmap } from "./devops";
import { fullstackRoadmap } from "./fullstack";
import type {
  RoadmapLevel,
  RoadmapNode,
  RoadmapTrack,
  RoadmapTrackId,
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
