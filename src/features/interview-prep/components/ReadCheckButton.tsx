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
      variant={read ? "success" : "outline"}
      size="icon-xs"
      onClick={onToggle}
      aria-pressed={read}
      aria-label={read ? "Mark as unread" : "Mark as read"}
      title={read ? "Marked as read (click to undo)" : "Mark as read"}
      className={cn("shrink-0 rounded-full", className)}
    >
      <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
    </Button>
  );
}
