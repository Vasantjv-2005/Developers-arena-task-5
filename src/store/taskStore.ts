import { create } from "zustand";
import type { Task, TaskFilters, Priority, Status } from "@/types/task";

const PRIORITY_ORDER: Record<Priority, number> = { high: 0, medium: 1, low: 2 };

interface TaskState {
  tasks: Task[];
  selectedTaskId: string | null;
  filters: TaskFilters;
  isFormOpen: boolean;
  editingTask: Task | null;

  // Actions
  addTask: (task: Omit<Task, "id" | "createdAt" | "updatedAt">) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  selectTask: (id: string | null) => void;
  setFilter: (filter: Partial<TaskFilters>) => void;
  openForm: (task?: Task) => void;
  closeForm: () => void;
  getFilteredTasks: () => Task[];
}

const sampleTasks: Task[] = [
  {
    id: "1",
    title: "Design landing page wireframes",
    description: "Create wireframes for the new product landing page. Include hero section, features, pricing, and CTA sections.",
    priority: "high",
    status: "in_progress",
    deadline: new Date(Date.now() + 2 * 86400000).toISOString(),
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    title: "Set up CI/CD pipeline",
    description: "Configure GitHub Actions for automated testing and deployment to staging environment.",
    priority: "high",
    status: "todo",
    deadline: new Date(Date.now() + 5 * 86400000).toISOString(),
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Write API documentation",
    description: "Document all REST endpoints with request/response examples using OpenAPI spec.",
    priority: "medium",
    status: "todo",
    deadline: new Date(Date.now() + 7 * 86400000).toISOString(),
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    title: "Fix responsive navigation",
    description: "The hamburger menu doesn't close properly on mobile after navigation.",
    priority: "medium",
    status: "done",
    deadline: null,
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: "5",
    title: "Update dependencies",
    description: "Run npm audit and update packages with security vulnerabilities.",
    priority: "low",
    status: "todo",
    deadline: new Date(Date.now() + 14 * 86400000).toISOString(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: sampleTasks,
  selectedTaskId: null,
  filters: {
    status: "all",
    priority: "all",
    search: "",
    sortField: "createdAt",
    sortDirection: "desc",
  },
  isFormOpen: false,
  editingTask: null,

  addTask: (taskData) => {
    const now = new Date().toISOString();
    const task: Task = {
      ...taskData,
      id: crypto.randomUUID(),
      createdAt: now,
      updatedAt: now,
    };
    set((state) => ({ tasks: [task, ...state.tasks] }));
  },

  updateTask: (id, updates) => {
    set((state) => ({
      tasks: state.tasks.map((t) =>
        t.id === id ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      ),
    }));
  },

  deleteTask: (id) => {
    set((state) => ({
      tasks: state.tasks.filter((t) => t.id !== id),
      selectedTaskId: state.selectedTaskId === id ? null : state.selectedTaskId,
    }));
  },

  selectTask: (id) => set({ selectedTaskId: id }),

  setFilter: (filter) =>
    set((state) => ({ filters: { ...state.filters, ...filter } })),

  openForm: (task) => set({ isFormOpen: true, editingTask: task ?? null }),
  closeForm: () => set({ isFormOpen: false, editingTask: null }),

  getFilteredTasks: () => {
    const { tasks, filters } = get();
    let filtered = [...tasks];

    if (filters.status !== "all") {
      filtered = filtered.filter((t) => t.status === filters.status);
    }
    if (filters.priority !== "all") {
      filtered = filtered.filter((t) => t.priority === filters.priority);
    }
    if (filters.search) {
      const q = filters.search.toLowerCase();
      filtered = filtered.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      );
    }

    filtered.sort((a, b) => {
      const dir = filters.sortDirection === "asc" ? 1 : -1;
      switch (filters.sortField) {
        case "priority":
          return (PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]) * dir;
        case "deadline": {
          if (!a.deadline && !b.deadline) return 0;
          if (!a.deadline) return 1;
          if (!b.deadline) return -1;
          return (new Date(a.deadline).getTime() - new Date(b.deadline).getTime()) * dir;
        }
        case "title":
          return a.title.localeCompare(b.title) * dir;
        default:
          return (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()) * dir;
      }
    });

    return filtered;
  },
}));
