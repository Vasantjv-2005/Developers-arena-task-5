import { format, isPast, isToday } from "date-fns";
import { Calendar, Flag, MoreVertical, Trash2, Edit } from "lucide-react";
import type { Task } from "@/types/task";
import { useTaskStore } from "@/store/taskStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

const priorityConfig = {
  high: { label: "High", className: "bg-priority-high/10 text-priority-high border-priority-high/20" },
  medium: { label: "Medium", className: "bg-priority-medium/10 text-priority-medium border-priority-medium/20" },
  low: { label: "Low", className: "bg-priority-low/10 text-priority-low border-priority-low/20" },
};

const statusConfig = {
  todo: { label: "To Do", className: "bg-status-todo/10 text-status-todo" },
  in_progress: { label: "In Progress", className: "bg-status-progress/10 text-status-progress" },
  done: { label: "Done", className: "bg-status-done/10 text-status-done" },
};

export function TaskCard({ task }: { task: Task }) {
  const { selectTask, selectedTaskId, deleteTask, openForm, updateTask } = useTaskStore();
  const isSelected = selectedTaskId === task.id;
  const isOverdue = task.deadline && isPast(new Date(task.deadline)) && task.status !== "done";
  const isDueToday = task.deadline && isToday(new Date(task.deadline));

  const cycleStatus = () => {
    const order = ["todo", "in_progress", "done"] as const;
    const idx = order.indexOf(task.status);
    updateTask(task.id, { status: order[(idx + 1) % 3] });
  };

  return (
    <div
      onClick={() => selectTask(task.id)}
      className={cn(
        "group p-4 rounded-lg border cursor-pointer transition-all duration-150 animate-fade-in-up",
        "bg-card hover:shadow-elevated",
        isSelected
          ? "border-primary ring-1 ring-primary/20 shadow-elevated"
          : "border-border hover:border-primary/30"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5">
            <button
              onClick={(e) => { e.stopPropagation(); cycleStatus(); }}
              className={cn(
                "h-4 w-4 rounded-full border-2 flex-shrink-0 transition-colors",
                task.status === "done"
                  ? "bg-status-done border-status-done"
                  : task.status === "in_progress"
                  ? "border-status-progress"
                  : "border-muted-foreground/30"
              )}
            />
            <h3
              className={cn(
                "font-medium text-sm truncate text-card-foreground",
                task.status === "done" && "line-through text-muted-foreground"
              )}
            >
              {task.title}
            </h3>
          </div>

          {task.description && (
            <p className="text-xs text-muted-foreground line-clamp-2 ml-6 mb-2">
              {task.description}
            </p>
          )}

          <div className="flex items-center gap-2 ml-6 flex-wrap">
            <Badge variant="outline" className={cn("text-[10px] px-1.5 py-0", priorityConfig[task.priority].className)}>
              <Flag className="h-2.5 w-2.5 mr-1" />
              {priorityConfig[task.priority].label}
            </Badge>
            <Badge variant="secondary" className={cn("text-[10px] px-1.5 py-0", statusConfig[task.status].className)}>
              {statusConfig[task.status].label}
            </Badge>
            {task.deadline && (
              <span
                className={cn(
                  "text-[10px] flex items-center gap-1",
                  isOverdue ? "text-destructive font-medium" : isDueToday ? "text-priority-medium font-medium" : "text-muted-foreground"
                )}
              >
                <Calendar className="h-2.5 w-2.5" />
                {isOverdue ? "Overdue · " : isDueToday ? "Today · " : ""}
                {format(new Date(task.deadline), "MMM d")}
              </span>
            )}
          </div>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild onClick={(e) => e.stopPropagation()}>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity"
            >
              <MoreVertical className="h-3.5 w-3.5" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-36">
            <DropdownMenuItem onClick={() => openForm(task)}>
              <Edit className="h-3.5 w-3.5 mr-2" /> Edit
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => deleteTask(task.id)}
              className="text-destructive focus:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5 mr-2" /> Delete
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
