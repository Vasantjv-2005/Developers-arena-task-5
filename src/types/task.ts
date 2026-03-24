export type Priority = "high" | "medium" | "low";
export type Status = "todo" | "in_progress" | "done";

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: Priority;
  status: Status;
  deadline: string | null;
  createdAt: string;
  updatedAt: string;
}

export type SortField = "deadline" | "priority" | "createdAt" | "title";
export type SortDirection = "asc" | "desc";

export interface TaskFilters {
  status: Status | "all";
  priority: Priority | "all";
  search: string;
  sortField: SortField;
  sortDirection: SortDirection;
}
