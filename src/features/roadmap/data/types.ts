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
  | "gauge"
  | "rocket"
  | "book"
  | "wrench"
  | "zap"
  | "globe"
  | "lock"
  | "blocks"
  | "brain"
  | "compass"
  | "flame"
  | "typescript"
  | "javascript"
  | "python"
  | "react"
  | "nextjs"
  | "nodejs"
  | "fastapi"
  | "langchain"
  | "docker"
  | "kubernetes"
  | "tailwind"
  | "graphql"
  | "postgres"
  | "go"
  | "rust";

export interface TopicDetail {
  title: string;
  details?: string;
  subtopics?: string[];
  keyConcepts?: string[];
}

export interface RoadmapResource {
  label: string;
  href: string;
}

export interface RoadmapLevel {
  level: number;
  slug: string;
  title: string;
  summary: string;
  estimatedHours?: number;
}

export interface StackChoiceOption {
  id: string;
  label: string;
}

export interface StackChoiceGroup {
  id: string;
  label: string;
  defaultOptionId: string;
  options: StackChoiceOption[];
}

export interface RoadmapNode {
  id: string;
  step: number;
  level?: number;
  choiceGroup?: string;
  stackOption?: string;
  title: string;
  subtitle: string;
  iconKey: NodeIconKey;
  col: number;
  row: number;
  description: string;
  whyItMatters?: string;
  topics: string[];
  topicDetails?: TopicDetail[];
  resources?: RoadmapResource[];
  qnaHref?: string;
}

export interface RoadmapEdge {
  id: string;
  from: string;
  to: string;
}

export type RoadmapAccent = "sky" | "amber" | "violet";

export interface RoadmapTrack {
  id: string;
  title: string;
  lastUpdated: string;
  accent: RoadmapAccent;
  isCustom?: boolean;
  stackChoices?: StackChoiceGroup[];
  levels?: RoadmapLevel[];
  nodes: RoadmapNode[];
  edges: RoadmapEdge[];
}

export interface CustomRoadmapTrack extends RoadmapTrack {
  id: string;
  isCustom: true;
  createdAt: string;
}
