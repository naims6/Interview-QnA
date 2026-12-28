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
import type {
  CustomRoadmapTrack,
  NodeIconKey,
  RoadmapAccent,
  RoadmapEdge,
  RoadmapNode,
} from "@/features/roadmap/data";

const STORAGE_KEY_PREFIX = "career_track_custom_roadmaps_";

export interface CustomNodeInput {
  title: string;
  subtitle: string;
  description: string;
  iconKey: NodeIconKey;
  topics: string[];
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

function readStoredRoadmaps(userId: string): CustomRoadmapTrack[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(getStorageKey(userId));
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as CustomRoadmapTrack[]) : [];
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
    ({ title, accent }: { title: string; accent: RoadmapAccent }) => {
      if (!user) return null;
      const trimmed = title.trim();
      if (!trimmed) return null;
      const today = formatToday();
      const created: CustomRoadmapTrack = {
        id: generateId("custom"),
        title: trimmed,
        accent,
        isCustom: true,
        createdAt: today,
        lastUpdated: today,
        nodes: [],
        edges: [],
      };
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
            title: patch.title?.trim() || roadmap.title,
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

      const baseNode: Omit<RoadmapNode, "step" | "col" | "row"> = {
        id: generateId(`${trackId}-node`),
        title: input.title.trim(),
        subtitle: input.subtitle.trim(),
        description: input.description.trim(),
        iconKey: input.iconKey,
        topics: input.topics.map((t) => t.trim()).filter(Boolean),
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

          const updatedFields: RoadmapNode = {
            ...existing,
            title:
              patch.title !== undefined ? patch.title.trim() : existing.title,
            subtitle:
              patch.subtitle !== undefined
                ? patch.subtitle.trim()
                : existing.subtitle,
            description:
              patch.description !== undefined
                ? patch.description.trim()
                : existing.description,
            iconKey: patch.iconKey ?? existing.iconKey,
            topics:
              patch.topics !== undefined
                ? patch.topics.map((t) => t.trim()).filter(Boolean)
                : existing.topics,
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
