"use client";

import { useMemo, useRef, useState } from "react";
import { ArrowRight, LocateFixed, Minus, Plus } from "lucide-react";
import type {
  RoadmapEdge,
  RoadmapNode,
} from "@/features/roadmap/data/types";
import { RoadmapNodeCard } from "./RoadmapNodeCard";
import { cn } from "@/lib/utils";

const NODE_WIDTH = 204;
const NODE_HEIGHT = 84;
const COL_GAP = 52;
const ROW_GAP = 72;
const PAD_X = 56;
const PAD_Y = 44;

interface NodeProgressInfo {
  completed: number;
  total: number;
  isComplete: boolean;
}

interface RoadmapCanvasProps {
  nodes: RoadmapNode[];
  edges: RoadmapEdge[];
  getNodeProgress: (node: RoadmapNode) => NodeProgressInfo;
  onSelectNode: (node: RoadmapNode) => void;
  onToggleNode: (node: RoadmapNode) => void;
}

function getNodePosition(node: RoadmapNode) {
  return {
    x: PAD_X + node.col * (NODE_WIDTH + COL_GAP),
    y: PAD_Y + node.row * (NODE_HEIGHT + ROW_GAP),
  };
}

function buildConnectorPath(
  fromPos: { x: number; y: number },
  toPos: { x: number; y: number },
  sameRow: boolean
): string {
  const x1 = fromPos.x + NODE_WIDTH;
  const y1 = fromPos.y + NODE_HEIGHT / 2;
  const x2 = toPos.x;
  const y2 = toPos.y + NODE_HEIGHT / 2;

  if (sameRow) {
    const dx = Math.max(Math.abs(x2 - x1) * 0.5, 24);
    return `M ${x1} ${y1} C ${x1 + dx} ${y1}, ${x2 - dx} ${y2}, ${x2} ${y2}`;
  }

  const offset = 26;
  const r = 12;
  const midY = (y1 + y2) / 2;

  return [
    `M ${x1} ${y1}`,
    `L ${x1 + offset - r} ${y1}`,
    `Q ${x1 + offset} ${y1} ${x1 + offset} ${y1 + r}`,
    `L ${x1 + offset} ${midY - r}`,
    `Q ${x1 + offset} ${midY} ${x1 + offset - r} ${midY}`,
    `L ${x2 - offset + r} ${midY}`,
    `Q ${x2 - offset} ${midY} ${x2 - offset} ${midY + r}`,
    `L ${x2 - offset} ${y2 - r}`,
    `Q ${x2 - offset} ${y2} ${x2 - offset + r} ${y2}`,
    `L ${x2} ${y2}`,
  ].join(" ");
}

export function RoadmapCanvas({
  nodes,
  edges,
  getNodeProgress,
  onSelectNode,
  onToggleNode,
}: RoadmapCanvasProps) {
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const dragOriginRef = useRef<{
    pointerX: number;
    pointerY: number;
    panX: number;
    panY: number;
  } | null>(null);

  const {
    nodeMap,
    incomingSet,
    outgoingSet,
    graphWidth,
    graphHeight,
    orderedNodes,
  } = useMemo(() => {
    const map = new Map<string, RoadmapNode>();
    const incoming = new Set<string>();
    const outgoing = new Set<string>();
    let maxCol = 0;
    let maxRow = 0;

    for (const node of nodes) {
      map.set(node.id, node);
      if (node.col > maxCol) maxCol = node.col;
      if (node.row > maxRow) maxRow = node.row;
    }

    for (const edge of edges) {
      outgoing.add(edge.from);
      incoming.add(edge.to);
    }

    const sorted = [...nodes].sort((a, b) => a.step - b.step);

    return {
      nodeMap: map,
      incomingSet: incoming,
      outgoingSet: outgoing,
      graphWidth: PAD_X * 2 + (maxCol + 1) * NODE_WIDTH + maxCol * COL_GAP,
      graphHeight: PAD_Y * 2 + (maxRow + 1) * NODE_HEIGHT + maxRow * ROW_GAP,
      orderedNodes: sorted,
    };
  }, [nodes, edges]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const target = e.target as HTMLElement;
    if (target.closest("[data-roadmap-node='true']") || target.closest("button")) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragOriginRef.current = {
      pointerX: e.clientX,
      pointerY: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !dragOriginRef.current) return;
    const dx = e.clientX - dragOriginRef.current.pointerX;
    const dy = e.clientY - dragOriginRef.current.pointerY;
    setPan({
      x: dragOriginRef.current.panX + dx,
      y: dragOriginRef.current.panY + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
    dragOriginRef.current = null;
  };

  const isTransformed = pan.x !== 0 || pan.y !== 0 || zoom !== 1;

  return (
    <div className="h-full w-full">
      {/* Desktop / Tablet: full-space, centered, drag-to-pan dot-grid canvas */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={cn(
          "relative hidden h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(rgba(120,120,128,0.22)_1px,transparent_1px)] [background-size:22px_22px] select-none md:flex",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
      >
        <div
          className="relative shrink-0 transition-transform duration-75 ease-out"
          style={{
            width: `${graphWidth}px`,
            height: `${graphHeight}px`,
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
          }}
        >
          <svg
            aria-hidden="true"
            width={graphWidth}
            height={graphHeight}
            className="pointer-events-none absolute inset-0"
          >
            {edges.map((edge) => {
              const fromNode = nodeMap.get(edge.from);
              const toNode = nodeMap.get(edge.to);
              if (!fromNode || !toNode) return null;

              const fromPos = getNodePosition(fromNode);
              const toPos = getNodePosition(toNode);
              const pathD = buildConnectorPath(
                fromPos,
                toPos,
                fromNode.row === toNode.row
              );

              const fromDone = getNodeProgress(fromNode).isComplete;
              const toDone = getNodeProgress(toNode).isComplete;
              const isCompletedEdge = fromDone && toDone;
              const isNextEdge = fromDone && !toDone;

              return (
                <path
                  key={edge.id}
                  d={pathD}
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={isNextEdge ? "5 4" : undefined}
                  className={cn(
                    "transition-colors duration-200",
                    isCompletedEdge && "stroke-emerald-500",
                    isNextEdge && "stroke-foreground/45",
                    !isCompletedEdge &&
                      !isNextEdge &&
                      "stroke-muted-foreground/25"
                  )}
                  strokeWidth={isCompletedEdge ? 2.25 : 1.75}
                />
              );
            })}
          </svg>

          {nodes.map((node) => {
            const pos = getNodePosition(node);
            const nodeProgress = getNodeProgress(node);
            return (
              <div
                key={node.id}
                className="absolute"
                style={{
                  left: `${pos.x}px`,
                  top: `${pos.y}px`,
                  width: `${NODE_WIDTH}px`,
                  height: `${NODE_HEIGHT}px`,
                }}
              >
                <RoadmapNodeCard
                  node={node}
                  learnedCount={nodeProgress.completed}
                  totalTopics={nodeProgress.total}
                  hasIncoming={incomingSet.has(node.id)}
                  hasOutgoing={outgoingSet.has(node.id)}
                  onSelect={onSelectNode}
                  onToggleNode={onToggleNode}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom-left Next Up quick jump */}
        {(() => {
          const nextUpNode = orderedNodes.find(
            (n) => !getNodeProgress(n).isComplete
          );
          if (!nextUpNode) return null;
          return (
            <button
              type="button"
              onClick={() => onSelectNode(nextUpNode)}
              className="absolute bottom-4 left-4 z-20 inline-flex cursor-pointer items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 text-xs font-medium text-foreground shadow-xs backdrop-blur-xs transition-colors hover:border-foreground/30 hover:bg-card"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              <span className="text-muted-foreground">Next up:</span>
              <span className="font-semibold">
                {String(nextUpNode.step).padStart(2, "0")} · {nextUpNode.title}
              </span>
              <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          );
        })()}

        {/* Bottom-right subtle canvas controls */}
        <div className="absolute bottom-4 right-4 z-20 flex items-center gap-1 rounded-lg border border-border bg-card/90 p-1 shadow-xs backdrop-blur-xs">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.1).toFixed(2)))}
            aria-label="Zoom out"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <span className="min-w-[40px] text-center text-[11px] font-medium tabular-nums text-muted-foreground">
            {Math.round(zoom * 100)}%
          </span>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.25, +(z + 0.1).toFixed(2)))}
            aria-label="Zoom in"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          {isTransformed && (
            <button
              type="button"
              onClick={() => {
                setPan({ x: 0, y: 0 });
                setZoom(1);
              }}
              aria-label="Center view"
              title="Center view"
              className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md border-l border-border/70 pl-1 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            >
              <LocateFixed className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Mobile: clean vertical step-by-step list */}
      <div className="h-full overflow-y-auto px-3 py-5 md:hidden">
        <div className="mx-auto max-w-md space-y-0">
          {orderedNodes.map((node, idx) => {
            const nodeProgress = getNodeProgress(node);
            const isLast = idx === orderedNodes.length - 1;
            return (
              <div key={node.id} className="flex flex-col items-stretch">
                <div className="min-h-[84px]">
                  <RoadmapNodeCard
                    node={node}
                    learnedCount={nodeProgress.completed}
                    totalTopics={nodeProgress.total}
                    hasIncoming={false}
                    hasOutgoing={false}
                    onSelect={onSelectNode}
                    onToggleNode={onToggleNode}
                  />
                </div>
                {!isLast && (
                  <div className="flex justify-center py-1" aria-hidden="true">
                    <div
                      className={cn(
                        "h-5 w-0.5 rounded-full",
                        nodeProgress.isComplete ? "bg-emerald-500" : "bg-border"
                      )}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
