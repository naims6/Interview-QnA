"use client";

import { useMemo, useState, type DragEvent } from "react";
import {
  LayoutGrid,
  Plus,
  Search,
  Table2,
  X,
} from "lucide-react";
import { AppHeader } from "@/components/AppHeader";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { JobCard } from "@/features/job-tracker/components/JobCard";
import { JobDetailDialog } from "@/features/job-tracker/components/JobDetailDialog";
import { JobFormDialog } from "@/features/job-tracker/components/JobFormDialog";
import { JobTableView } from "@/features/job-tracker/components/JobTableView";
import { useAuth } from "@/features/auth/context/AuthContext";
import { useJobApplications } from "@/features/job-tracker/hooks/useJobApplications";
import {
  KANBAN_COLUMNS,
  WORK_MODE_LABELS,
  type ApplicationStatus,
  type JobApplication,
  type JobApplicationInput,
  type WorkMode,
} from "@/features/job-tracker/data/types";

type ViewMode = "board" | "table";
type StatusFilter = "all" | ApplicationStatus;
type WorkModeFilter = "all" | WorkMode;

export function JobTrackerWorkspace() {
  const { user } = useAuth();
  const {
    applications,
    isLoaded,
    createApplication,
    updateApplication,
    moveApplicationStatus,
    deleteApplication,
  } = useJobApplications(user?.id);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [workModeFilter, setWorkModeFilter] = useState<WorkModeFilter>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("board");
  const [selectedJob, setSelectedJob] = useState<JobApplication | null>(null);
  const [formDialogOpen, setFormDialogOpen] = useState(false);
  const [defaultStatus, setDefaultStatus] =
    useState<ApplicationStatus>("applied");
  const [editingJob, setEditingJob] = useState<JobApplication | null>(null);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [dragOverColumn, setDragOverColumn] =
    useState<ApplicationStatus | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const hasActiveFilters =
    Boolean(normalizedQuery) ||
    statusFilter !== "all" ||
    workModeFilter !== "all";

  const filteredApplications = useMemo(() => {
    return applications.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) {
        return false;
      }
      if (workModeFilter !== "all" && item.workMode !== workModeFilter) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        item.company.toLowerCase().includes(normalizedQuery) ||
        item.role.toLowerCase().includes(normalizedQuery) ||
        item.location.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [applications, normalizedQuery, statusFilter, workModeFilter]);

  const applicationsByStatus = useMemo(() => {
    const grouped: Record<ApplicationStatus, JobApplication[]> = {
      applied: [],
      interview: [],
      rejected: [],
    };
    for (const item of filteredApplications) {
      grouped[item.status].push(item);
    }
    return grouped;
  }, [filteredApplications]);

  const clearFilters = () => {
    setSearchQuery("");
    setStatusFilter("all");
    setWorkModeFilter("all");
  };

  const openCreateDialog = (status: ApplicationStatus = "applied") => {
    setEditingJob(null);
    setDefaultStatus(status);
    setFormDialogOpen(true);
  };

  const openEditDialog = (application: JobApplication) => {
    setEditingJob(application);
    setFormDialogOpen(true);
  };

  const handleSave = (input: JobApplicationInput) => {
    if (editingJob) {
      updateApplication(editingJob.id, input);
    } else {
      createApplication(input);
    }
  };

  const handleDragStart = (event: DragEvent<HTMLDivElement>, id: string) => {
    setDraggedId(id);
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", id);
  };

  const handleDragEnd = () => {
    setDraggedId(null);
    setDragOverColumn(null);
  };

  const handleDragOver = (
    event: DragEvent<HTMLElement>,
    columnId: ApplicationStatus
  ) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    if (dragOverColumn !== columnId) {
      setDragOverColumn(columnId);
    }
  };

  const handleDrop = (
    event: DragEvent<HTMLElement>,
    columnId: ApplicationStatus
  ) => {
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain") || draggedId;
    if (id) {
      moveApplicationStatus(id, columnId);
    }
    setDraggedId(null);
    setDragOverColumn(null);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <AppHeader maxWidthClass="max-w-6xl" sticky />

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-6 sm:px-6">
        <h1 className="font-serif text-3xl font-bold tracking-tight text-foreground">
          Job Application Tracker
        </h1>

        {/* Toolbar: Search + Filters + View Switcher + Add */}
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative w-full sm:max-w-xs">
              <Search
                className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search company, role, or location..."
                aria-label="Search applications"
                className="bg-card pr-8 pl-9"
              />
              {searchQuery && (
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </Button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <Select
                value={statusFilter}
                onValueChange={(value) =>
                  setStatusFilter(value as StatusFilter)
                }
              >
                <SelectTrigger
                  aria-label="Filter by stage"
                  size="sm"
                  className="h-9 w-[130px] bg-card text-xs cursor-pointer"
                >
                  <SelectValue placeholder="All stages" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="text-xs cursor-pointer">
                    All stages
                  </SelectItem>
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

              <Select
                value={workModeFilter}
                onValueChange={(value) =>
                  setWorkModeFilter(value as WorkModeFilter)
                }
              >
                <SelectTrigger
                  aria-label="Filter by work mode"
                  size="sm"
                  className="h-9 w-[130px] bg-card text-xs cursor-pointer"
                >
                  <SelectValue placeholder="All modes" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all" className="text-xs cursor-pointer">
                    All modes
                  </SelectItem>
                  {(Object.keys(WORK_MODE_LABELS) as WorkMode[]).map((mode) => (
                    <SelectItem
                      key={mode}
                      value={mode}
                      className="text-xs cursor-pointer"
                    >
                      {WORK_MODE_LABELS[mode]}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {hasActiveFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={clearFilters}
                  className="h-9 px-2.5 text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  Clear
                </Button>
              )}
            </div>
          </div>

          <div className="flex items-center justify-between gap-3 lg:justify-end">
            <span className="text-xs text-muted-foreground">
              {hasActiveFilters
                ? `${filteredApplications.length} of ${applications.length} shown`
                : `${applications.length} ${applications.length === 1 ? "application" : "applications"}`}
            </span>

            {/* View Mode Toggle */}
            <div
              role="group"
              aria-label="View mode"
              className="inline-flex items-center rounded-md border border-border bg-card p-0.5"
            >
              <Button
                type="button"
                variant={viewMode === "board" ? "secondary" : "ghost"}
                size="xs"
                onClick={() => setViewMode("board")}
                aria-pressed={viewMode === "board"}
                className="cursor-pointer"
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                Board
              </Button>
              <Button
                type="button"
                variant={viewMode === "table" ? "secondary" : "ghost"}
                size="xs"
                onClick={() => setViewMode("table")}
                aria-pressed={viewMode === "table"}
                className="cursor-pointer"
              >
                <Table2 className="h-3.5 w-3.5" />
                Table
              </Button>
            </div>

            <Button
              type="button"
              size="sm"
              onClick={() => openCreateDialog("applied")}
              className="cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Add Application
            </Button>
          </div>
        </div>

        {/* Workspace View */}
        {!isLoaded ? (
          <div className="flex flex-1 gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {KANBAN_COLUMNS.map((col) => (
              <div
                key={col.id}
                className="min-h-[420px] w-[82vw] max-w-[320px] shrink-0 rounded-xl border border-border bg-card/40 p-4 md:w-auto md:max-w-none"
              />
            ))}
          </div>
        ) : viewMode === "table" ? (
          <JobTableView
            applications={filteredApplications}
            hasSearchQuery={hasActiveFilters}
            onSelect={setSelectedJob}
            onEdit={openEditDialog}
            onStatusChange={moveApplicationStatus}
          />
        ) : (
          <div className="flex flex-1 gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
            {KANBAN_COLUMNS.map((column) => {
              const items = applicationsByStatus[column.id];
              const isDropTarget = dragOverColumn === column.id;

              return (
                <section
                  key={column.id}
                  aria-label={`${column.label} column`}
                  onDragOver={(e) => handleDragOver(e, column.id)}
                  onDragLeave={() => {
                    if (dragOverColumn === column.id) {
                      setDragOverColumn(null);
                    }
                  }}
                  onDrop={(e) => handleDrop(e, column.id)}
                  className={`flex min-h-[420px] w-[82vw] max-w-[320px] shrink-0 flex-col overflow-hidden rounded-xl border transition-colors md:w-auto md:max-w-none ${
                    isDropTarget
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card/40"
                  }`}
                >
                  {/* Column Header */}
                  <div className="flex items-center justify-between border-b border-border/60 bg-muted/60 px-3.5 py-2.5">
                    <h2 className="text-sm font-semibold text-foreground">
                      {column.label}
                    </h2>

                    <div className="flex items-center gap-1.5">
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon-xs"
                        onClick={() => openCreateDialog(column.id)}
                        aria-label={`Add application to ${column.label}`}
                        title={`Add to ${column.label}`}
                        className="text-muted-foreground hover:text-foreground cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </Button>
                      <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-muted px-1.5 text-xs font-medium text-muted-foreground">
                        {items.length}
                      </span>
                    </div>
                  </div>

                  {/* Cards */}
                  <div className="flex flex-1 flex-col gap-2.5 p-3">
                    {items.length > 0
                      ? items.map((item) => (
                          <JobCard
                            key={item.id}
                            application={item}
                            isDragging={draggedId === item.id}
                            onDragStart={handleDragStart}
                            onDragEnd={handleDragEnd}
                            onSelect={setSelectedJob}
                          />
                        ))
                      : hasActiveFilters && (
                          <div className="flex flex-1 items-center justify-center py-10 text-xs text-muted-foreground">
                            No matching applications
                          </div>
                        )}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </main>

      <Footer maxWidthClass="max-w-6xl" />

      {/* Job Details Modal */}
      <JobDetailDialog
        application={selectedJob}
        open={Boolean(selectedJob)}
        onOpenChange={(open) => {
          if (!open) setSelectedJob(null);
        }}
        onEdit={openEditDialog}
      />

      {/* Add / Edit Modal */}
      {formDialogOpen && (
        <JobFormDialog
          key={editingJob ? editingJob.id : `new-${defaultStatus}`}
          open={formDialogOpen}
          onOpenChange={setFormDialogOpen}
          initialData={editingJob}
          defaultStatus={defaultStatus}
          onSave={handleSave}
          onDelete={deleteApplication}
        />
      )}
    </div>
  );
}
