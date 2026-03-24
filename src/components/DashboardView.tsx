import { CheckCircle2, Circle, Clock, ListTodo, TrendingUp, AlertTriangle } from "lucide-react";
import { useTaskStore } from "@/store/taskStore";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { isPast } from "date-fns";

export function DashboardView() {
  const tasks = useTaskStore((s) => s.tasks);

  const stats = {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    inProgress: tasks.filter((t) => t.status === "in_progress").length,
    done: tasks.filter((t) => t.status === "done").length,
    overdue: tasks.filter((t) => t.deadline && isPast(new Date(t.deadline)) && t.status !== "done").length,
    completionRate: tasks.length > 0 ? Math.round((tasks.filter((t) => t.status === "done").length / tasks.length) * 100) : 0,
  };

  const statCards = [
    { label: "Total Tasks", value: stats.total, icon: ListTodo, color: "text-primary" },
    { label: "To Do", value: stats.todo, icon: Circle, color: "text-status-todo" },
    { label: "In Progress", value: stats.inProgress, icon: Clock, color: "text-status-progress" },
    { label: "Completed", value: stats.done, icon: CheckCircle2, color: "text-status-done" },
    { label: "Overdue", value: stats.overdue, icon: AlertTriangle, color: "text-destructive" },
    { label: "Completion", value: `${stats.completionRate}%`, icon: TrendingUp, color: "text-accent" },
  ];

  return (
    <div className="p-6 space-y-6 max-w-5xl">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Overview of your productivity</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.label} className="shadow-card border-border">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
                  <p className="text-2xl font-bold text-foreground mt-1">{stat.value}</p>
                </div>
                <stat.icon className={`h-8 w-8 ${stat.color} opacity-60`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent tasks */}
      <div>
        <h2 className="text-sm font-semibold text-foreground mb-3">Recent Activity</h2>
        <div className="space-y-2">
          {tasks.slice(0, 5).map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-card border border-border shadow-card"
            >
              <div
                className={`h-2 w-2 rounded-full flex-shrink-0 ${
                  task.status === "done"
                    ? "bg-status-done"
                    : task.status === "in_progress"
                    ? "bg-status-progress"
                    : "bg-status-todo"
                }`}
              />
              <span className="text-sm text-foreground truncate flex-1">{task.title}</span>
              <span className="text-xs text-muted-foreground capitalize">
                {task.priority}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
