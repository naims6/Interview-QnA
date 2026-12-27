"use client";

import { ExternalLink, Pencil } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  KANBAN_COLUMNS,
  WORK_MODE_LABELS,
  type ApplicationStatus,
  type JobApplication,
} from "@/features/job-tracker/data/types";

interface JobTableViewProps {
  applications: JobApplication[];
  hasSearchQuery: boolean;
  onSelect: (application: JobApplication) => void;
  onEdit: (application: JobApplication) => void;
  onStatusChange: (id: string, status: ApplicationStatus) => void;
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "—";
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function JobTableView({
  applications,
  hasSearchQuery,
  onSelect,
  onEdit,
  onStatusChange,
}: JobTableViewProps) {
  if (applications.length === 0) {
    return (
      <div className="flex items-center justify-center rounded-lg border border-dashed border-border bg-card/50 py-14 text-sm text-muted-foreground">
        {hasSearchQuery
          ? "No matching applications"
          : "No applications added yet."}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-card">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-border bg-muted/40 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            <th className="px-4 py-3 whitespace-nowrap">Applied</th>
            <th className="px-4 py-3">Company</th>
            <th className="px-4 py-3">Role</th>
            <th className="px-4 py-3">Stage</th>
            <th className="hidden px-4 py-3 md:table-cell">Location</th>
            <th className="hidden px-4 py-3 lg:table-cell">Salary</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {applications.map((item) => (
            <tr
              key={item.id}
              onClick={() => onSelect(item)}
              className="transition-colors hover:bg-muted/40 cursor-pointer"
            >
              <td className="px-4 py-3 whitespace-nowrap text-muted-foreground">
                {formatDate(item.appliedDate)}
              </td>

              <td className="px-4 py-3 font-medium text-foreground">
                <div className="flex items-center gap-1.5">
                  <span>{item.company}</span>
                  {item.jobUrl && (
                    <a
                      href={item.jobUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={`Open job posting for ${item.company}`}
                      className="text-muted-foreground hover:text-foreground"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </td>

              <td className="px-4 py-3 text-foreground">{item.role}</td>

              <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                <Select
                  value={item.status}
                  onValueChange={(value) =>
                    onStatusChange(item.id, value as ApplicationStatus)
                  }
                >
                  <SelectTrigger
                    aria-label={`Change stage for ${item.company} ${item.role}`}
                    size="sm"
                    className="h-7 w-[115px] px-2 text-xs cursor-pointer"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {KANBAN_COLUMNS.map((col) => (
                      <SelectItem
                        key={col.id}
                        value={col.id}
                        className="text-xs cursor-pointer"
                      >
                        {col.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </td>

              <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                {WORK_MODE_LABELS[item.workMode]}
                {item.location ? ` · ${item.location}` : ""}
              </td>

              <td className="hidden px-4 py-3 text-muted-foreground lg:table-cell">
                {item.salaryRange || "—"}
              </td>

              <td
                className="px-4 py-3 text-right"
                onClick={(e) => e.stopPropagation()}
              >
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => onEdit(item)}
                  aria-label={`Edit ${item.company} ${item.role}`}
                  title="Edit"
                  className="text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
