"use client";

import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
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
    <Button
      type="button"
      variant="outline"
      size="icon-xs"
      onClick={onToggle}
      aria-pressed={read}
      aria-label={read ? "Mark as unread" : "Mark as read"}
      title={read ? "Marked as read (click to undo)" : "Mark as read"}
      className={cn(
        "h-6 w-6 shrink-0 rounded-full cursor-pointer shadow-none",
        read
          ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-600 hover:bg-emerald-500/25 hover:text-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-400 dark:hover:bg-emerald-500/25"
          : "border-border bg-background text-muted-foreground/55 hover:border-emerald-500/50 hover:bg-background hover:text-emerald-600 dark:hover:text-emerald-400",
        className
      )}
    >
      <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
    </Button>
  );
}
