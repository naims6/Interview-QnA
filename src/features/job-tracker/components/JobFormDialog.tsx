"use client";

import { useState, type FormEvent } from "react";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  KANBAN_COLUMNS,
  WORK_MODE_LABELS,
  type ApplicationStatus,
  type JobApplication,
  type JobApplicationInput,
  type WorkMode,
} from "@/features/job-tracker/data/types";

interface JobFormDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialData?: JobApplication | null;
  defaultStatus?: ApplicationStatus;
  onSave: (input: JobApplicationInput) => void;
  onDelete?: (id: string) => void;
}

function getTodayIsoDate(): string {
  return new Date().toISOString().slice(0, 10);
}

export function JobFormDialog({
  open,
  onOpenChange,
  initialData,
  defaultStatus = "applied",
  onSave,
  onDelete,
}: JobFormDialogProps) {
  const isEditing = Boolean(initialData);

  const [company, setCompany] = useState(initialData?.company ?? "");
  const [role, setRole] = useState(initialData?.role ?? "");
  const [status, setStatus] = useState<ApplicationStatus>(
    initialData?.status ?? defaultStatus
  );
  const [workMode, setWorkMode] = useState<WorkMode>(
    initialData?.workMode ?? "remote"
  );
  const [location, setLocation] = useState(initialData?.location ?? "");
  const [salaryRange, setSalaryRange] = useState(
    initialData?.salaryRange ?? ""
  );
  const [jobUrl, setJobUrl] = useState(initialData?.jobUrl ?? "");
  const [appliedDate, setAppliedDate] = useState(
    initialData?.appliedDate ?? getTodayIsoDate()
  );
  const [notes, setNotes] = useState(initialData?.notes ?? "");
  const [error, setError] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedCompany = company.trim();
    const trimmedRole = role.trim();

    if (!trimmedCompany || !trimmedRole) {
      setError("Company and role are required.");
      return;
    }

    onSave({
      company: trimmedCompany,
      role: trimmedRole,
      status,
      workMode,
      location: location.trim(),
      salaryRange: salaryRange.trim(),
      jobUrl: jobUrl.trim(),
      appliedDate: appliedDate || getTodayIsoDate(),
      notes: notes.trim(),
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>
            {isEditing ? "Edit Application" : "Add Application"}
          </DialogTitle>
          <DialogDescription>
            {isEditing
              ? "Update details, stage, or interview notes."
              : "Track a new job application on your board."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <p
              role="alert"
              className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-xs text-destructive"
            >
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="job-company"
                className="text-xs font-medium text-foreground"
              >
                Company *
              </label>
              <Input
                id="job-company"
                value={company}
                onChange={(e) => {
                  setCompany(e.target.value);
                  if (error) setError("");
                }}
                placeholder="e.g. Linear"
                autoFocus
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="job-role"
                className="text-xs font-medium text-foreground"
              >
                Role *
              </label>
              <Input
                id="job-role"
                value={role}
                onChange={(e) => {
                  setRole(e.target.value);
                  if (error) setError("");
                }}
                placeholder="e.g. Frontend Engineer"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">
                Stage
              </label>
              <Select
                value={status}
                onValueChange={(value) => setStatus(value as ApplicationStatus)}
              >
                <SelectTrigger className="w-full cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {KANBAN_COLUMNS.map((col) => (
                    <SelectItem
                      key={col.id}
                      value={col.id}
                      className="cursor-pointer"
                    >
                      {col.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-medium text-foreground">
                Work Mode
              </label>
              <Select
                value={workMode}
                onValueChange={(value) => setWorkMode(value as WorkMode)}
              >
                <SelectTrigger className="w-full cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(WORK_MODE_LABELS) as WorkMode[]).map((mode) => (
                    <SelectItem
                      key={mode}
                      value={mode}
                      className="cursor-pointer"
                    >
                      {WORK_MODE_LABELS[mode]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="job-date"
                className="text-xs font-medium text-foreground"
              >
                Applied Date
              </label>
              <Input
                id="job-date"
                type="date"
                value={appliedDate}
                onChange={(e) => setAppliedDate(e.target.value)}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="job-location"
                className="text-xs font-medium text-foreground"
              >
                Location
              </label>
              <Input
                id="job-location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. San Francisco, CA"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="job-salary"
                className="text-xs font-medium text-foreground"
              >
                Salary Range
              </label>
              <Input
                id="job-salary"
                value={salaryRange}
                onChange={(e) => setSalaryRange(e.target.value)}
                placeholder="e.g. $140k - $170k"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="job-url"
              className="text-xs font-medium text-foreground"
            >
              Job Posting URL
            </label>
            <Input
              id="job-url"
              type="url"
              value={jobUrl}
              onChange={(e) => setJobUrl(e.target.value)}
              placeholder="https://..."
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="job-notes"
              className="text-xs font-medium text-foreground"
            >
              Notes
            </label>
            <Textarea
              id="job-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Recruiter contact, interview rounds, or follow-up reminders..."
              rows={3}
            />
          </div>

          <DialogFooter className="items-center justify-between gap-2 pt-2 sm:justify-between">
            <div>
              {isEditing && initialData && onDelete && (
                confirmDelete ? (
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      onClick={() => {
                        onDelete(initialData.id);
                        onOpenChange(false);
                      }}
                      className="cursor-pointer"
                    >
                      Confirm Delete
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setConfirmDelete(false)}
                      className="cursor-pointer"
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setConfirmDelete(true)}
                    className="text-destructive hover:bg-destructive/10 hover:text-destructive cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </Button>
                )
              )}
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onOpenChange(false)}
                className="cursor-pointer"
              >
                Cancel
              </Button>
              <Button type="submit" size="sm" className="cursor-pointer">
                {isEditing ? "Save Changes" : "Add Application"}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
