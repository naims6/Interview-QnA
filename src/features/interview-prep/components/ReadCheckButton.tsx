"use client";

import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface ReadCheckButtonProps {
  read: boolean;
  onToggle: () => void;
  className?: string;
}

/**
 * Compact circular checkmark button to mark a question as read or unread.
 */
export function ReadCheckButton({
  read,
  onToggle,
  className,
}: ReadCheckButtonProps) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={read}
      aria-label={read ? "Mark as unread" : "Mark as read"}
      title={read ? "Marked as read (click to undo)" : "Mark as read"}
      className={cn(
        "inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors cursor-pointer",
        read
          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 dark:text-emerald-400"
          : "border-border bg-background text-muted-foreground/50 hover:border-emerald-500/50 hover:text-emerald-600 dark:hover:text-emerald-400",
        className
      )}
    >
      <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
    </button>
  );
}
