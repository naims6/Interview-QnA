"use client";

import { AppHeader } from "@/components/AppHeader";

interface StoriesHeaderProps {
  backHref?: string;
  backLabel?: string;
  maxWidthClass?: string;
}

export function StoriesHeader({
  backHref = "/",
  backLabel = "Portal",
  maxWidthClass = "max-w-5xl",
}: StoriesHeaderProps) {
  return (
    <AppHeader
      backHref={backHref}
      backLabel={backLabel}
      maxWidthClass={maxWidthClass}
      sticky
    />
  );
}
