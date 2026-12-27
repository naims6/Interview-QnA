"use client";

import {
  Banknote,
  BriefcaseBusiness,
  Calendar,
  ExternalLink,
  MapPin,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  KANBAN_COLUMNS,
  WORK_MODE_LABELS,
  type ApplicationStatus,
  type JobApplication,
} from "@/features/job-tracker/data/types";

interface JobDetailDialogProps {
  application: JobApplication | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: (application: JobApplication) => void;
}

const STATUS_BADGE_CLASSES: Record<ApplicationStatus, string> = {
  applied: "border-border bg-muted/70 text-foreground",
  interview: "border-primary/30 bg-primary/10 text-primary",
  rejected: "border-destructive/30 bg-destructive/10 text-destructive",
};

function formatFullDate(dateStr: string): string {
  if (!dateStr) return "—";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function JobDetailDialog({
  application,
  open,
  onOpenChange,
  onEdit,
}: JobDetailDialogProps) {
  if (!application) return null;

  const stageLabel =
    KANBAN_COLUMNS.find((col) => col.id === application.status)?.label ??
    application.status;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="gap-0 overflow-hidden p-0 sm:max-w-lg">
        {/* Header */}
        <DialogHeader className="border-b border-border bg-muted/25 px-6 pt-6 pb-4">
          <div className="flex items-center justify-between gap-3 pr-6">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
              {application.company}
            </span>
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${STATUS_BADGE_CLASSES[application.status]}`}
            >
              {stageLabel}
            </span>
          </div>

          <DialogTitle className="pt-1 text-xl leading-snug text-foreground">
            {application.role}
          </DialogTitle>
          <DialogDescription className="sr-only">
            Application details for {application.role} at {application.company}
          </DialogDescription>
        </DialogHeader>

        {/* Body */}
        <div className="space-y-5 px-6 py-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-2.5">
              <BriefcaseBusiness className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="space-y-0.5">
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Work Mode
                </span>
                <p className="text-sm font-medium text-foreground">
                  {WORK_MODE_LABELS[application.workMode]}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="space-y-0.5">
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Location
                </span>
                <p className="text-sm font-medium text-foreground">
                  {application.location || "—"}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="space-y-0.5">
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Applied Date
                </span>
                <p className="text-sm font-medium text-foreground">
                  {formatFullDate(application.appliedDate)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Banknote className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
              <div className="space-y-0.5">
                <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                  Salary Range
                </span>
                <p className="text-sm font-medium text-foreground">
                  {application.salaryRange || "—"}
                </p>
              </div>
            </div>
          </div>

          {application.jobUrl && (
            <div className="flex items-center justify-between rounded-md border border-border bg-muted/25 px-3.5 py-2.5 text-sm">
              <span className="text-xs font-medium text-muted-foreground">
                Job Posting
              </span>
              <a
                href={application.jobUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
              >
                <span>Open listing</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}

          <div className="space-y-1.5">
            <span className="block text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
              Notes
            </span>
            <div className="min-h-20 rounded-md border border-border bg-muted/20 p-3.5 text-sm leading-relaxed text-foreground whitespace-pre-wrap">
              {application.notes ? (
                application.notes
              ) : (
                <span className="text-muted-foreground">No notes added.</span>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <DialogFooter className="border-t border-border bg-muted/20 px-6 py-3.5">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="cursor-pointer"
          >
            Close
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => {
              onOpenChange(false);
              onEdit(application);
            }}
            className="cursor-pointer"
          >
            <Pencil className="h-3.5 w-3.5" />
            Edit
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
