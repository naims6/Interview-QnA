"use client";

import { AppHeader } from "@/components/AppHeader";

interface StoriesHeaderProps {
  maxWidthClass?: string;
}

export function StoriesHeader({
  maxWidthClass = "max-w-7xl",
}: StoriesHeaderProps) {
  return <AppHeader maxWidthClass={maxWidthClass} sticky />;
}
