import {
  Activity,
  Atom,
  Bot,
  Braces,
  Cloud,
  Code2,
  Container,
  Cpu,
  Database,
  Gauge,
  GitBranch,
  Layers,
  Network,
  Palette,
  Search,
  Server,
  Shield,
  Sparkles,
  Terminal,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type {
  NodeIconKey,
  RoadmapTrack,
} from "@/features/roadmap/data/types";

export const NODE_ICONS: Record<NodeIconKey, LucideIcon> = {
  code: Code2,
  palette: Palette,
  braces: Braces,
  atom: Atom,
  server: Server,
  database: Database,
  shield: Shield,
  git: GitBranch,
  terminal: Terminal,
  container: Container,
  network: Network,
  cloud: Cloud,
  workflow: Workflow,
  activity: Activity,
  cpu: Cpu,
  sparkles: Sparkles,
  layers: Layers,
  search: Search,
  bot: Bot,
  gauge: Gauge,
};

export const TRACK_ACCENT_META: Record<
  RoadmapTrack["accent"],
  {
    progressClass: string;
    dotClass: string;
  }
> = {
  sky: {
    progressClass: "bg-sky-500",
    dotClass: "bg-sky-500",
  },
  violet: {
    progressClass: "bg-violet-500",
    dotClass: "bg-violet-500",
  },
  amber: {
    progressClass: "bg-amber-500",
    dotClass: "bg-amber-500",
  },
};
