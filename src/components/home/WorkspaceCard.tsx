"use client";

import { useRef, type ComponentType, type PointerEvent } from "react";
import { ArrowRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export interface WorkspaceFeatureItem {
  id: string;
  index: string;
  title: string;
  icon: ComponentType<{ className?: string }>;
  href?: string;
  requiresAuth?: boolean;
}

interface WorkspaceCardProps {
  feature: WorkspaceFeatureItem;
  isLocked: boolean;
  animationIndex: number;
  onSelect: (feature: WorkspaceFeatureItem) => void;
  onHoverChange: (hovered: boolean) => void;
}

export function WorkspaceCard({
  feature,
  isLocked,
  animationIndex,
  onSelect,
  onHoverChange,
}: WorkspaceCardProps) {
  const cardRef = useRef<HTMLButtonElement | null>(null);
  const Icon = feature.icon;

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <button
      ref={cardRef}
      type="button"
      onClick={() => onSelect(feature)}
      onPointerMove={handlePointerMove}
      onPointerEnter={() => onHoverChange(true)}
      onPointerLeave={() => onHoverChange(false)}
      onFocus={() => onHoverChange(true)}
      onBlur={() => onHoverChange(false)}
      style={{
        animationDelay: `${140 + animationIndex * 55}ms`,
      }}
      className={cn(
        "home-fade-up group relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-xl border border-border/75 bg-card/80 px-4 py-3.5 text-left shadow-[0_1px_3px_rgba(15,23,42,0.04)] backdrop-blur-md transition-all duration-200 ease-out cursor-pointer sm:px-5 sm:py-4 dark:border-border/70 dark:bg-card/75 dark:shadow-[0_1px_3px_rgba(0,0,0,0.25)]",
        "hover:-translate-y-0.5 hover:border-primary/35 hover:bg-card/95 hover:shadow-[0_8px_24px_-14px_rgba(15,23,42,0.16)] dark:hover:border-primary/40 dark:hover:bg-card/90 dark:hover:shadow-[0_8px_24px_-14px_rgba(0,0,0,0.55)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        "active:translate-y-0 active:scale-[0.995]"
      )}
    >
      {/* Subtle cursor-tracking sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), color-mix(in srgb, var(--color-primary) 7%, transparent), transparent 72%)",
        }}
      />

      {/* Subtle left accent bar on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-2.5 left-0 w-0.5 origin-center scale-y-0 rounded-full bg-primary transition-transform duration-200 ease-out group-hover:scale-y-100"
      />

      <div className="relative z-10 flex min-w-0 items-center gap-3.5">
        <span className="w-5 shrink-0 font-mono text-xs text-muted-foreground/80 transition-colors group-hover:text-primary">
          {feature.index}
        </span>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-background/70 text-muted-foreground transition-all duration-200 group-hover:scale-105 group-hover:border-primary/30 group-hover:bg-primary/10 group-hover:text-primary">
          <Icon className="h-4 w-4" />
        </div>

        <span className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-[15px]">
          {feature.title}
        </span>
      </div>

      <div className="relative z-10 flex shrink-0 items-center">
        {isLocked ? (
          <Lock
            className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70"
            aria-label="Login required"
          />
        ) : (
          <ArrowRight className="h-4 w-4 text-muted-foreground transition-all duration-200 group-hover:translate-x-1 group-hover:text-primary" />
        )}
      </div>
    </button>
  );
}
