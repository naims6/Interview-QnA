export type ApplicationStatus = "applied" | "interview" | "rejected";

export type WorkMode = "remote" | "hybrid" | "onsite";

export interface JobApplication {
  id: string;
  userId: string;
  company: string;
  role: string;
  status: ApplicationStatus;
  workMode: WorkMode;
  location: string;
  salaryRange: string;
  jobUrl: string;
  appliedDate: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export type JobApplicationInput = Omit<
  JobApplication,
  "id" | "userId" | "createdAt" | "updatedAt"
>;

export interface KanbanColumnConfig {
  id: ApplicationStatus;
  label: string;
}

export const KANBAN_COLUMNS: KanbanColumnConfig[] = [
  { id: "applied", label: "Applied" },
  { id: "interview", label: "Interview" },
  { id: "rejected", label: "Rejected" },
];

export const WORK_MODE_LABELS: Record<WorkMode, string> = {
  remote: "Remote",
  hybrid: "Hybrid",
  onsite: "Onsite",
};
