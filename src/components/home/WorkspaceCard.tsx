"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { ArrowRight, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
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
  "home-fade-up group flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl border border-border bg-card/90 px-4 py-3.5 text-left shadow-xs backdrop-blur-xs transition-colors duration-150 sm:px-5 sm:py-4",
  "hover:border-primary/40 hover:bg-card",
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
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
        <span className="w-5 shrink-0 font-mono text-xs text-muted-foreground transition-colors group-hover:text-primary">
          {feature.index}
        </span>

        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-muted/60 text-muted-foreground transition-colors duration-150 group-hover:border-primary/30 group-hover:bg-primary/10 group-hover:text-primary">
          <Icon className="h-4 w-4" />
        </div>

        <span className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-[15px]">
          {feature.title}
        </span>
      </div>

      <div className="flex shrink-0 items-center">
        {isLocked ? (
          <Lock
            className="h-3.5 w-3.5 shrink-0 text-muted-foreground"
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
    <Button
      type="button"
      variant="unstyled"
      onClick={() => onSelect(feature)}
      {...sharedProps}
    >
      {content}
    </Button>
  );
}
