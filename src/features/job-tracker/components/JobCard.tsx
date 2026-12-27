"use client";

import type { DragEvent } from "react";
import { Building2 } from "lucide-react";
import type { JobApplication } from "@/features/job-tracker/data/types";

interface JobCardProps {
  application: JobApplication;
  isDragging: boolean;
  onDragStart: (event: DragEvent<HTMLDivElement>, id: string) => void;
  onDragEnd: () => void;
  onSelect: (application: JobApplication) => void;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function JobCard({
  application,
  isDragging,
  onDragStart,
  onDragEnd,
  onSelect,
}: JobCardProps) {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, application.id)}
      onDragEnd={onDragEnd}
      onClick={() => onSelect(application)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(application);
        }
      }}
      className={`rounded-lg border border-border bg-card p-3.5 text-left transition-colors hover:border-foreground/25 cursor-pointer ${
        isDragging ? "opacity-50" : "opacity-100"
      }`}
    >
      <div className="flex items-center gap-2">
        <Building2 className="h-4 w-4 shrink-0 text-muted-foreground" />
        <span className="truncate text-sm font-medium text-foreground">
          {application.company}
        </span>
      </div>

      <div className="mt-2 flex items-center justify-between gap-3 text-xs text-muted-foreground">
        <span className="truncate">{application.role}</span>
        {application.appliedDate && (
          <span className="shrink-0">{formatDate(application.appliedDate)}</span>
        )}
      </div>
    </div>
  );
}
