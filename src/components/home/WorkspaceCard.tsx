"use client";

import type { ComponentType } from "react";
import Link from "next/link";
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

const cardClassName = cn(
  "home-fade-up group flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left backdrop-blur-xl transition-all duration-150 ease-out sm:px-5 sm:py-4",
  "border-black/[0.08] bg-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.65),0_1px_3px_rgba(15,23,42,0.05)]",
  "dark:border-white/[0.09] dark:bg-[#161921]/75 dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06),0_2px_8px_rgba(0,0,0,0.3)]",
  "hover:border-primary/40 hover:bg-white/92 hover:shadow-[0_6px_20px_-10px_rgba(15,23,42,0.14)]",
  "dark:hover:border-primary/45 dark:hover:bg-[#1a1e28]/90 dark:hover:shadow-[0_8px_24px_-10px_rgba(0,0,0,0.55)]",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
  "active:scale-[0.995]"
);

export function WorkspaceCard({
  feature,
  isLocked,
  animationIndex,
  onSelect,
  onHoverChange,
}: WorkspaceCardProps) {
  const Icon = feature.icon;
  const href = isLocked ? "/login?reason=auth-required" : feature.href;

  const sharedProps = {
    className: cardClassName,
    style: { animationDelay: `${140 + animationIndex * 55}ms` },
    onPointerEnter: () => onHoverChange(true),
    onPointerLeave: () => onHoverChange(false),
    onFocus: () => onHoverChange(true),
    onBlur: () => onHoverChange(false),
  };

  const content = (
    <>
      <div className="flex min-w-0 items-center gap-3.5">
        <span className="w-5 shrink-0 font-mono text-xs text-muted-foreground/80 transition-colors group-hover:text-primary">
          {feature.index}
        </span>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/[0.07] bg-background/75 text-muted-foreground transition-colors duration-150 group-hover:border-primary/30 group-hover:bg-primary/10 group-hover:text-primary dark:border-white/[0.08]">
          <Icon className="h-4 w-4" />
        </div>

        <span className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-[15px]">
          {feature.title}
        </span>
      </div>

      <div className="flex shrink-0 items-center">
        {isLocked ? (
          <Lock
            className="h-3.5 w-3.5 shrink-0 text-muted-foreground/70"
            aria-label="Login required"
          />
        ) : (
          <ArrowRight className="h-4 w-4 text-muted-foreground transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-primary" />
        )}
      </div>
    </>
  );

  if (href) {
    return (
      <Link href={href} {...sharedProps}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={() => onSelect(feature)} {...sharedProps}>
      {content}
    </button>
  );
}
