"use client";

import type { DragEvent } from "react";
import { Calendar } from "lucide-react";
import type { JobApplication } from "@/data/job-tracker/types";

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
      <span className="block text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        {application.company}
      </span>

      <h3 className="mt-1 text-sm font-semibold leading-snug text-foreground">
        {application.role}
      </h3>

      {application.appliedDate && (
        <div className="mt-2.5 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Calendar className="h-3.5 w-3.5 shrink-0" />
          <span>{formatDate(application.appliedDate)}</span>
        </div>
      )}
    </div>
  );
}
