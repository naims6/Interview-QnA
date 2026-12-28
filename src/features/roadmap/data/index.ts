import { aiEngineerRoadmap } from "./ai-engineer";
import { devopsRoadmap } from "./devops";
import { fullstackRoadmap } from "./fullstack";
import type { RoadmapNode, RoadmapTrack, RoadmapTrackId } from "./types";

export type {
  CustomRoadmapTrack,
  NodeIconKey,
  RoadmapAccent,
  RoadmapEdge,
  RoadmapNode,
  RoadmapTrack,
  RoadmapTrackId,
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

export function getTrackProgress(
  track: RoadmapTrack,
  isNodeLearned: (node: RoadmapNode) => boolean
): { completed: number; total: number; percentage: number } {
  const total = track.nodes.length;
  if (total === 0) return { completed: 0, total: 0, percentage: 0 };

  let completed = 0;
  for (const node of track.nodes) {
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
