"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "@/features/auth/context/AuthContext";
import { useRoadmapProgress } from "@/features/roadmap/context/RoadmapProgressContext";
import {
  getNodeLevel,
  type CustomRoadmapTrack,
  type NodeIconKey,
  type RoadmapAccent,
  type RoadmapEdge,
  type RoadmapLevel,
  type RoadmapNode,
  type RoadmapTrack,
  type TopicDetail,
} from "@/features/roadmap/data";

const STORAGE_KEY_PREFIX = "career_track_custom_roadmaps_";

export interface CustomNodeInput {
  title: string;
  subtitle?: string;
  description?: string;
  iconKey: NodeIconKey;
  topics: string[];
  topicDetails?: TopicDetail[];
  level?: number;
}

export type NodePlacement =
  | { mode: "end" }
  | { mode: "start" }
  | { mode: "after"; targetNodeId: string }
  | { mode: "before"; targetNodeId: string }
  | { mode: "branch"; targetNodeId: string }
  | { mode: "keep" };

interface CustomRoadmapsContextValue {
  customRoadmaps: CustomRoadmapTrack[];
  isLoaded: boolean;
  getCustomRoadmap: (id: string) => CustomRoadmapTrack | undefined;
  createRoadmap: (input: {
    title: string;
    accent: RoadmapAccent;
    template?: RoadmapTrack;
  }) => CustomRoadmapTrack | null;
  updateRoadmap: (
    id: string,
    patch: { title?: string; accent?: RoadmapAccent },
  ) => void;
  deleteRoadmap: (id: string) => void;
  addNode: (
    trackId: string,
    input: CustomNodeInput,
    placement?: NodePlacement,
  ) => RoadmapNode | null;
  updateNode: (
    trackId: string,
    nodeId: string,
    patch: Partial<CustomNodeInput>,
    placement?: NodePlacement,
  ) => void;
  deleteNode: (trackId: string, nodeId: string) => void;
  moveNodeInGrid: (
    trackId: string,
    nodeId: string,
    direction: "left" | "right" | "up" | "down",
  ) => void;
  deleteEdge: (trackId: string, edgeId: string) => void;
  addLevel: (trackId: string) => RoadmapLevel | null;
  updateLevel: (
    trackId: string,
    levelNumber: number,
    patch: { title?: string; summary?: string },
  ) => void;
  deleteLevel: (trackId: string, levelNumber: number) => void;
  reorderLevel: (
    trackId: string,
    levelNumber: number,
    direction: "up" | "down",
  ) => void;
}

const CustomRoadmapsContext = createContext<CustomRoadmapsContextValue | null>(
  null,
);

function generateId(prefix: string): string {
  if (
    typeof crypto !== "undefined" &&
    typeof crypto.randomUUID === "function"
  ) {
    return `${prefix}-${crypto.randomUUID().slice(0, 8)}`;
  }
  return `${prefix}-${Date.now().toString(36)}-${Math.random()
    .toString(36)
    .slice(2, 7)}`;
}

function formatToday(): string {
  return new Date().toISOString().slice(0, 10);
}

function getStorageKey(userId: string): string {
  return `${STORAGE_KEY_PREFIX}${userId}`;
}

function normalizeOneStepPerLevel(
  roadmap: CustomRoadmapTrack,
): CustomRoadmapTrack {
  const counts = new Map<number, number>();
  let hasDuplicate = false;
  for (const node of roadmap.nodes) {
    const lvl = getNodeLevel(node);
    const nextCount = (counts.get(lvl) ?? 0) + 1;
    counts.set(lvl, nextCount);
    if (nextCount > 1) hasDuplicate = true;
  }
  if (!hasDuplicate) return roadmap;

  const sortedNodes = [...roadmap.nodes].sort((a, b) => {
    const lvlDiff = getNodeLevel(a) - getNodeLevel(b);
    return lvlDiff !== 0 ? lvlDiff : a.step - b.step;
  });

  const existingLevels = new Map(
    (roadmap.levels ?? []).map((l) => [l.level, l]),
  );

  const normalizedNodes = sortedNodes.map((node, index) => ({
    ...node,
    step: index + 1,
    level: index + 1,
  }));

  const levelCount = Math.max(
    normalizedNodes.length,
    roadmap.levels?.length ?? 0,
    1,
  );
  const normalizedLevels: RoadmapLevel[] = Array.from(
    { length: levelCount },
    (_, index) => {
      const lvlNum = index + 1;
      const existing = existingLevels.get(lvlNum);
      const matchingNode = normalizedNodes[index];
      return (
        existing ?? {
          level: lvlNum,
          slug: `level-${lvlNum}`,
          title: matchingNode?.title.trim() || `Level ${lvlNum}`,
          summary: `Stage ${lvlNum} technologies and core concepts for ${roadmap.title}.`,
        }
      );
    },
  );

  return {
    ...roadmap,
    levels: normalizedLevels,
    nodes: normalizedNodes,
  };
}

function readStoredRoadmaps(userId: string): CustomRoadmapTrack[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return (parsed as CustomRoadmapTrack[]).map(normalizeOneStepPerLevel);
  } catch {
    return [];
  }
}

function writeStoredRoadmaps(
  userId: string,
  roadmaps: CustomRoadmapTrack[],
): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      getStorageKey(userId),
      JSON.stringify(roadmaps),
    );
  } catch {
    // Ignore storage quota errors in demo mode.
  }
}

function normalizeSteps(nodes: RoadmapNode[]): RoadmapNode[] {
  const sorted = [...nodes].sort((a, b) =>
    a.col !== b.col ? a.col - b.col : a.row - b.row,
  );
  const stepById = new Map<string, number>();
  sorted.forEach((node, index) => {
    stepById.set(node.id, index + 1);
  });
  return nodes.map((node) => ({
    ...node,
    step: stepById.get(node.id) ?? node.step,
  }));
}

function insertNodeWithPlacement(
  existingNodes: RoadmapNode[],
  existingEdges: RoadmapEdge[],
  newNodeBase: Omit<RoadmapNode, "step" | "col" | "row">,
  placement: NodePlacement,
): { nodes: RoadmapNode[]; edges: RoadmapEdge[]; placedNode: RoadmapNode } {
  if (existingNodes.length === 0) {
    const placedNode: RoadmapNode = { ...newNodeBase, step: 1, col: 0, row: 0 };
    return { nodes: [placedNode], edges: existingEdges, placedNode };
  }

  let nodes = existingNodes.map((n) => ({ ...n }));
  let edges = existingEdges.map((e) => ({ ...e }));

  if (placement.mode === "start") {
    const firstNode = [...nodes].sort((a, b) =>
      a.col !== b.col ? a.col - b.col : a.row - b.row,
    )[0];
    nodes = nodes.map((n) => ({ ...n, col: n.col + 1 }));
    const placedNode: RoadmapNode = { ...newNodeBase, step: 1, col: 0, row: 0 };
    nodes.push(placedNode);
    if (firstNode) {
      edges.push({
        id: generateId("edge"),
        from: placedNode.id,
        to: firstNode.id,
      });
    }
    return { nodes: normalizeSteps(nodes), edges, placedNode };
  }

  if (placement.mode === "after") {
    const target = nodes.find((n) => n.id === placement.targetNodeId);
    if (target) {
      const insertCol = target.col + 1;
      nodes = nodes.map((n) =>
        n.col >= insertCol ? { ...n, col: n.col + 1 } : n,
      );
      const placedNode: RoadmapNode = {
        ...newNodeBase,
        step: target.step + 1,
        col: insertCol,
        row: target.row,
      };
      nodes.push(placedNode);

      // Splice outgoing edges on the same row/main path from target
      const outgoingFromTarget = edges.filter((e) => e.from === target.id);
      if (outgoingFromTarget.length > 0) {
        edges = edges.map((e) =>
          e.from === target.id ? { ...e, from: placedNode.id } : e,
        );
      }
      edges.push({
        id: generateId("edge"),
        from: target.id,
        to: placedNode.id,
      });
      return { nodes: normalizeSteps(nodes), edges, placedNode };
    }
  }

  if (placement.mode === "before") {
    const target = nodes.find((n) => n.id === placement.targetNodeId);
    if (target) {
      const insertCol = target.col;
      const insertRow = target.row;
      nodes = nodes.map((n) =>
        n.col >= insertCol ? { ...n, col: n.col + 1 } : n,
      );
      const placedNode: RoadmapNode = {
        ...newNodeBase,
        step: target.step,
        col: insertCol,
        row: insertRow,
      };
      nodes.push(placedNode);

      // Rewire incoming edges to target -> newNode, then connect newNode -> target
      edges = edges.map((e) =>
        e.to === target.id ? { ...e, to: placedNode.id } : e,
      );
      edges.push({
        id: generateId("edge"),
        from: placedNode.id,
        to: target.id,
      });
      return { nodes: normalizeSteps(nodes), edges, placedNode };
    }
  }

  if (placement.mode === "branch") {
    const target = nodes.find((n) => n.id === placement.targetNodeId);
    if (target) {
      const targetCol = target.col + 1;
      const occupied = new Set(nodes.map((n) => `${n.col}:${n.row}`));
      let targetRow = target.row + 1;
      while (occupied.has(`${targetCol}:${targetRow}`)) {
        targetRow += 1;
      }
      const placedNode: RoadmapNode = {
        ...newNodeBase,
        step: nodes.length + 1,
        col: targetCol,
        row: targetRow,
      };
      nodes.push(placedNode);
      edges.push({
        id: generateId("edge"),
        from: target.id,
        to: placedNode.id,
      });
      return { nodes: normalizeSteps(nodes), edges, placedNode };
    }
  }

  // Default: "end"
  const sorted = [...nodes].sort((a, b) =>
    a.col !== b.col ? a.col - b.col : a.row - b.row,
  );
  const lastNode = sorted[sorted.length - 1];
  const maxCol = Math.max(...nodes.map((n) => n.col));
  const placedNode: RoadmapNode = {
    ...newNodeBase,
    step: nodes.length + 1,
    col: maxCol + 1,
    row: 0,
  };
  nodes.push(placedNode);
  if (lastNode) {
    edges.push({
      id: generateId("edge"),
      from: lastNode.id,
      to: placedNode.id,
    });
  }
  return { nodes: normalizeSteps(nodes), edges, placedNode };
}

/**
 * Manages per-user custom roadmaps, nodes, and edges in localStorage.
 */
export function CustomRoadmapsProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { clearNodesProgress } = useRoadmapProgress();
  const [customRoadmaps, setCustomRoadmaps] = useState<CustomRoadmapTrack[]>(
    [],
  );
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const next = user ? readStoredRoadmaps(user.id) : [];
    queueMicrotask(() => {
      setCustomRoadmaps(next);
      setIsLoaded(true);
    });
  }, [user]);

  const persist = useCallback(
    (updater: (prev: CustomRoadmapTrack[]) => CustomRoadmapTrack[]) => {
      if (!user) return;
      setCustomRoadmaps((prev) => {
        const next = updater(prev);
        writeStoredRoadmaps(user.id, next);
        return next;
      });
    },
    [user],
  );

  const getCustomRoadmap = useCallback(
    (id: string) => customRoadmaps.find((r) => r.id === id),
    [customRoadmaps],
  );

  const createRoadmap = useCallback(
    ({
      title,
      accent,
      template,
    }: {
      title: string;
      accent: RoadmapAccent;
      template?: RoadmapTrack;
    }) => {
      if (!user) return null;
      const trimmed = title.trim() || "Untitled Roadmap";
      const today = formatToday();
      const trackId = generateId("custom");

      let nodes: RoadmapNode[] = [];
      let edges: RoadmapEdge[] = [];
      let levels: RoadmapLevel[] | undefined = undefined;

      if (template) {
        const idMap = new Map<string, string>();
        nodes = template.nodes.map((n) => {
          const newId = generateId(`${trackId}-node`);
          idMap.set(n.id, newId);
          return {
            ...n,
            id: newId,
            topics: [...n.topics],
          };
        });
        edges = template.edges
          .map((e) => {
            const from = idMap.get(e.from);
            const to = idMap.get(e.to);
            if (!from || !to) return null;
            return {
              id: generateId("edge"),
              from,
              to,
            };
          })
          .filter((e): e is RoadmapEdge => e !== null);
        if (template.levels && template.levels.length > 0) {
          levels = template.levels.map((l) => ({ ...l }));
        }
      }

      const created = normalizeOneStepPerLevel({
        id: trackId,
        title: trimmed,
        accent,
        isCustom: true,
        createdAt: today,
        lastUpdated: today,
        levels,
        nodes,
        edges,
      });
      persist((prev) => [created, ...prev]);
      return created;
    },
    [user, persist],
  );

  const updateRoadmap = useCallback(
    (id: string, patch: { title?: string; accent?: RoadmapAccent }) => {
      persist((prev) =>
        prev.map((roadmap) => {
          if (roadmap.id !== id) return roadmap;
          return {
            ...roadmap,
            title:
              patch.title !== undefined
                ? patch.title
                : roadmap.title,
            accent: patch.accent ?? roadmap.accent,
            lastUpdated: formatToday(),
          };
        }),
      );
    },
    [persist],
  );

  const deleteRoadmap = useCallback(
    (id: string) => {
      const target = customRoadmaps.find((r) => r.id === id);
      if (target && target.nodes.length > 0) {
        clearNodesProgress(target.nodes.map((n) => n.id));
      }
      persist((prev) => prev.filter((r) => r.id !== id));
    },
    [customRoadmaps, clearNodesProgress, persist],
  );

  const addNode = useCallback(
    (
      trackId: string,
      input: CustomNodeInput,
      placement: NodePlacement = { mode: "end" },
    ): RoadmapNode | null => {
      if (!user) return null;
      const target = customRoadmaps.find((r) => r.id === trackId);
      if (!target) return null;

      const targetLevel = input.level ?? 1;
      if (target.nodes.some((n) => getNodeLevel(n) === targetLevel)) {
        return null;
      }

      const baseNode: Omit<RoadmapNode, "step" | "col" | "row"> = {
        id: generateId(`${trackId}-node`),
        title: input.title,
        subtitle: input.subtitle ?? "",
        description: input.description ?? "",
        iconKey: input.iconKey,
        topics: input.topics.map((t) => t.trim()).filter(Boolean),
        ...(input.topicDetails ? { topicDetails: input.topicDetails } : {}),
        ...(input.level !== undefined ? { level: input.level } : {}),
      };

      const { nodes, edges, placedNode } = insertNodeWithPlacement(
        target.nodes,
        target.edges,
        baseNode,
        placement,
      );

      persist((prev) =>
        prev.map((roadmap) => {
          if (roadmap.id !== trackId) return roadmap;
          return {
            ...roadmap,
            lastUpdated: formatToday(),
            nodes,
            edges,
          };
        }),
      );

      return placedNode;
    },
    [user, customRoadmaps, persist],
  );

  const updateNode = useCallback(
    (
      trackId: string,
      nodeId: string,
      patch: Partial<CustomNodeInput>,
      placement: NodePlacement = { mode: "keep" },
    ) => {
      persist((prev) =>
        prev.map((roadmap) => {
          if (roadmap.id !== trackId) return roadmap;
          const existing = roadmap.nodes.find((n) => n.id === nodeId);
          if (!existing) return roadmap;

          const levelOccupied =
            patch.level !== undefined &&
            roadmap.nodes.some(
              (n) => n.id !== nodeId && getNodeLevel(n) === patch.level,
            );

          const updatedFields: RoadmapNode = {
            ...existing,
            title:
              patch.title !== undefined ? patch.title : existing.title,
            subtitle:
              patch.subtitle !== undefined
                ? patch.subtitle
                : existing.subtitle,
            description:
              patch.description !== undefined
                ? patch.description
                : existing.description,
            iconKey: patch.iconKey ?? existing.iconKey,
            topics:
              patch.topics !== undefined
                ? patch.topics.map((t) => t.trim()).filter(Boolean)
                : existing.topics,
            topicDetails:
              patch.topicDetails !== undefined
                ? patch.topicDetails
                : existing.topicDetails,
            level:
              patch.level !== undefined && !levelOccupied
                ? patch.level
                : existing.level,
          };

          if (placement.mode === "keep") {
            return {
              ...roadmap,
              lastUpdated: formatToday(),
              nodes: roadmap.nodes.map((n) =>
                n.id === nodeId ? updatedFields : n,
              ),
            };
          }

          // Remove node and re-insert at new placement, bridging any old gap
          const remainingNodes = roadmap.nodes.filter((n) => n.id !== nodeId);
          const incoming = roadmap.edges.filter((e) => e.to === nodeId);
          const outgoing = roadmap.edges.filter((e) => e.from === nodeId);
          let remainingEdges = roadmap.edges.filter(
            (e) => e.from !== nodeId && e.to !== nodeId,
          );
          if (incoming.length === 1 && outgoing.length === 1) {
            remainingEdges = [
              ...remainingEdges,
              {
                id: generateId("edge"),
                from: incoming[0].from,
                to: outgoing[0].to,
              },
            ];
          }

          const { nodes, edges } = insertNodeWithPlacement(
            remainingNodes,
            remainingEdges,
            {
              id: updatedFields.id,
              title: updatedFields.title,
              subtitle: updatedFields.subtitle,
              description: updatedFields.description,
              iconKey: updatedFields.iconKey,
              topics: updatedFields.topics,
              ...(updatedFields.level !== undefined
                ? { level: updatedFields.level }
                : {}),
            },
            placement,
          );

          return {
            ...roadmap,
            lastUpdated: formatToday(),
            nodes,
            edges,
          };
        }),
      );
    },
    [persist],
  );

  const deleteNode = useCallback(
    (trackId: string, nodeId: string) => {
      clearNodesProgress([nodeId]);
      persist((prev) =>
        prev.map((roadmap) => {
          if (roadmap.id !== trackId) return roadmap;
          const remaining = roadmap.nodes.filter((n) => n.id !== nodeId);
          const incoming = roadmap.edges.filter((e) => e.to === nodeId);
          const outgoing = roadmap.edges.filter((e) => e.from === nodeId);
          let edges = roadmap.edges.filter(
            (e) => e.from !== nodeId && e.to !== nodeId,
          );
          // Bridge linear chain if a middle node is deleted
          if (incoming.length === 1 && outgoing.length === 1) {
            edges = [
              ...edges,
              {
                id: generateId("edge"),
                from: incoming[0].from,
                to: outgoing[0].to,
              },
            ];
          }
          return {
            ...roadmap,
            lastUpdated: formatToday(),
            nodes: normalizeSteps(remaining),
            edges,
          };
        }),
      );
    },
    [clearNodesProgress, persist],
  );

  const moveNodeInGrid = useCallback(
    (
      trackId: string,
      nodeId: string,
      direction: "left" | "right" | "up" | "down",
    ) => {
      persist((prev) =>
        prev.map((roadmap) => {
          if (roadmap.id !== trackId) return roadmap;
          const target = roadmap.nodes.find((n) => n.id === nodeId);
          if (!target) return roadmap;

          const dCol =
            direction === "left" ? -1 : direction === "right" ? 1 : 0;
          const dRow = direction === "up" ? -1 : direction === "down" ? 1 : 0;
          const nextCol = Math.max(0, target.col + dCol);
          const nextRow = Math.max(0, target.row + dRow);
          if (nextCol === target.col && nextRow === target.row) return roadmap;

          const occupant = roadmap.nodes.find(
            (n) => n.id !== nodeId && n.col === nextCol && n.row === nextRow,
          );

          const updatedNodes = roadmap.nodes.map((n) => {
            if (n.id === nodeId) {
              return { ...n, col: nextCol, row: nextRow };
            }
            if (occupant && n.id === occupant.id) {
              return { ...n, col: target.col, row: target.row };
            }
            return n;
          });

          return {
            ...roadmap,
            lastUpdated: formatToday(),
            nodes: normalizeSteps(updatedNodes),
          };
        }),
      );
    },
    [persist],
  );

  const deleteEdge = useCallback(
    (trackId: string, edgeId: string) => {
      persist((prev) =>
        prev.map((roadmap) => {
          if (roadmap.id !== trackId) return roadmap;
          return {
            ...roadmap,
            lastUpdated: formatToday(),
            edges: roadmap.edges.filter((e) => e.id !== edgeId),
          };
        }),
      );
    },
    [persist],
  );

  const resolveLevels = (roadmap: CustomRoadmapTrack): RoadmapLevel[] => {
    if (roadmap.levels && roadmap.levels.length > 0) {
      return [...roadmap.levels].sort((a, b) => a.level - b.level);
    }
    const nums = Array.from(
      new Set(
        roadmap.nodes.map(
          (n) => n.level ?? Math.max(1, Math.ceil(n.step / 2)),
        ),
      ),
    ).sort((a, b) => a - b);
    if (nums.length === 0) {
      return [
        {
          level: 1,
          slug: "level-1",
          title: "Level 1",
          summary: `Core foundations for ${roadmap.title}.`,
        },
      ];
    }
    return nums.map((lvl) => ({
      level: lvl,
      slug: `level-${lvl}`,
      title: `Level ${lvl}`,
      summary: `Stage ${lvl} technologies and core concepts for ${roadmap.title}.`,
    }));
  };

  const addLevel = useCallback(
    (trackId: string): RoadmapLevel | null => {
      const target = customRoadmaps.find((r) => r.id === trackId);
      if (!target) return null;
      const existingLevels = resolveLevels(target);
      const nextNum =
        existingLevels.length > 0
          ? Math.max(...existingLevels.map((l) => l.level)) + 1
          : 1;
      const created: RoadmapLevel = {
        level: nextNum,
        slug: `level-${nextNum}`,
        title: `Level ${nextNum}`,
        summary: `Stage ${nextNum} topics and milestones.`,
      };

      persist((prev) =>
        prev.map((roadmap) => {
          if (roadmap.id !== trackId) return roadmap;
          const base = resolveLevels(roadmap);
          return {
            ...roadmap,
            lastUpdated: formatToday(),
            levels: [...base, created],
          };
        }),
      );

      return created;
    },
    [customRoadmaps, persist],
  );

  const updateLevel = useCallback(
    (
      trackId: string,
      levelNumber: number,
      patch: { title?: string; summary?: string },
    ) => {
      persist((prev) =>
        prev.map((roadmap) => {
          if (roadmap.id !== trackId) return roadmap;
          const base = resolveLevels(roadmap);
          return {
            ...roadmap,
            lastUpdated: formatToday(),
            levels: base.map((lvl) =>
              lvl.level === levelNumber
                ? {
                    ...lvl,
                    title: patch.title !== undefined ? patch.title : lvl.title,
                    summary:
                      patch.summary !== undefined ? patch.summary : lvl.summary,
                  }
                : lvl,
            ),
          };
        }),
      );
    },
    [persist],
  );

  const deleteLevel = useCallback(
    (trackId: string, levelNumber: number) => {
      const target = customRoadmaps.find((r) => r.id === trackId);
      if (!target) return;
      const targetLevels = resolveLevels(target);
      if (targetLevels.length <= 1) return;
      if (targetLevels[targetLevels.length - 1].level !== levelNumber) return;

      const removedNodeIds = target.nodes
        .filter((n) => getNodeLevel(n) === levelNumber)
        .map((n) => n.id);
      const removedSet = new Set(removedNodeIds);

      persist((prev) =>
        prev.map((roadmap) => {
          if (roadmap.id !== trackId) return roadmap;
          const base = resolveLevels(roadmap);
          if (base.length <= 1) return roadmap;
          if (base[base.length - 1].level !== levelNumber) return roadmap;
          const remaining = base.filter((l) => l.level !== levelNumber);
          return {
            ...roadmap,
            lastUpdated: formatToday(),
            levels: remaining,
            nodes: normalizeSteps(
              roadmap.nodes.filter((n) => getNodeLevel(n) !== levelNumber),
            ),
            edges: roadmap.edges.filter(
              (e) => !removedSet.has(e.from) && !removedSet.has(e.to),
            ),
          };
        }),
      );

      if (removedNodeIds.length > 0) {
        clearNodesProgress(removedNodeIds);
      }
    },
    [customRoadmaps, clearNodesProgress, persist],
  );

  const reorderLevel = useCallback(
    (trackId: string, levelNumber: number, direction: "up" | "down") => {
      persist((prev) =>
        prev.map((roadmap) => {
          if (roadmap.id !== trackId) return roadmap;
          const base = resolveLevels(roadmap);
          const idx = base.findIndex((l) => l.level === levelNumber);
          if (idx === -1) return roadmap;
          const swapIdx = direction === "up" ? idx - 1 : idx + 1;
          if (swapIdx < 0 || swapIdx >= base.length) return roadmap;

          const a = base[idx];
          const b = base[swapIdx];
          const updatedLevels = base.map((lvl) => {
            if (lvl.level === a.level) {
              return { ...b, level: a.level, slug: `level-${a.level}` };
            }
            if (lvl.level === b.level) {
              return { ...a, level: b.level, slug: `level-${b.level}` };
            }
            return lvl;
          });

          const updatedNodes = roadmap.nodes.map((n) => {
            const nodeLvl = n.level ?? Math.max(1, Math.ceil(n.step / 2));
            if (nodeLvl === a.level) return { ...n, level: b.level };
            if (nodeLvl === b.level) return { ...n, level: a.level };
            return n;
          });

          return {
            ...roadmap,
            lastUpdated: formatToday(),
            levels: updatedLevels,
            nodes: updatedNodes,
          };
        }),
      );
    },
    [persist],
  );

  const value = useMemo(
    () => ({
      customRoadmaps,
      isLoaded,
      getCustomRoadmap,
      createRoadmap,
      updateRoadmap,
      deleteRoadmap,
      addNode,
      updateNode,
      deleteNode,
      moveNodeInGrid,
      deleteEdge,
      addLevel,
      updateLevel,
      deleteLevel,
      reorderLevel,
    }),
    [
      customRoadmaps,
      isLoaded,
      getCustomRoadmap,
      createRoadmap,
      updateRoadmap,
      deleteRoadmap,
      addNode,
      updateNode,
      deleteNode,
      moveNodeInGrid,
      deleteEdge,
      addLevel,
      updateLevel,
      deleteLevel,
      reorderLevel,
    ],
  );

  return (
    <CustomRoadmapsContext.Provider value={value}>
      {children}
    </CustomRoadmapsContext.Provider>
  );
}

export function useCustomRoadmaps() {
  const ctx = useContext(CustomRoadmapsContext);
  if (!ctx) {
    throw new Error(
      "useCustomRoadmaps must be used inside CustomRoadmapsProvider",
    );
  }
  return ctx;
}
