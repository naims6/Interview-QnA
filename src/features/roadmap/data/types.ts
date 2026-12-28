import type { CareerTrackId } from "@/features/interview-prep/data/types";

export type RoadmapTrackId = CareerTrackId;

export type NodeIconKey =
  | "code"
  | "palette"
  | "braces"
  | "atom"
  | "server"
  | "database"
  | "shield"
  | "git"
  | "terminal"
  | "container"
  | "network"
  | "cloud"
  | "workflow"
  | "activity"
  | "cpu"
  | "sparkles"
  | "layers"
  | "search"
  | "bot"
  | "gauge";

export interface RoadmapNode {
  id: string;
  step: number;
  title: string;
  subtitle: string;
  iconKey: NodeIconKey;
  col: number;
  row: number;
  description: string;
  topics: string[];
  qnaHref?: string;
}

export interface RoadmapEdge {
  id: string;
  from: string;
  to: string;
}

export interface RoadmapTrack {
  id: RoadmapTrackId;
  title: string;
  lastUpdated: string;
  accent: "sky" | "amber" | "violet";
  nodes: RoadmapNode[];
  edges: RoadmapEdge[];
}
