import {
  LayoutDashboard,
  CheckSquare,
  Sparkles,
  Settings,
  Plus,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { useTaskStore } from "@/store/taskStore";

const navItems = [
  { title: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
  { title: "All Tasks", icon: CheckSquare, id: "tasks" },
  { title: "AI Planner", icon: Sparkles, id: "ai" },
  { title: "Settings", icon: Settings, id: "settings" },
];

interface AppSidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export function AppSidebar({ activeView, onViewChange }: AppSidebarProps) {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const openForm = useTaskStore((s) => s.openForm);
  const tasks = useTaskStore((s) => s.tasks);

  const stats = {
    total: tasks.length,
    todo: tasks.filter((t) => t.status === "todo").length,
    inProgress: tasks.filter((t) => t.status === "in_progress").length,
    done: tasks.filter((t) => t.status === "done").length,
  };

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          {!collapsed && (
            <span className="font-bold text-sm text-sidebar-accent-foreground tracking-tight">
              SmartTask
            </span>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        {!collapsed && (
          <div className="px-4 pb-2">
            <Button
              onClick={() => openForm()}
              className="w-full gradient-primary text-primary-foreground shadow-card"
              size="sm"
            >
              <Plus className="h-4 w-4 mr-2" />
              New Task
            </Button>
          </div>
        )}

        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.id}>
                  <SidebarMenuButton
                    onClick={() => onViewChange(item.id)}
                    isActive={activeView === item.id}
                    tooltip={item.title}
                  >
                    <item.icon className="h-4 w-4" />
                    {!collapsed && <span>{item.title}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {!collapsed && (
          <SidebarGroup>
            <SidebarGroupLabel>Overview</SidebarGroupLabel>
            <SidebarGroupContent>
              <div className="px-3 space-y-2 text-xs">
                <div className="flex justify-between items-center text-sidebar-foreground">
                  <span>To Do</span>
                  <span className="font-mono font-medium text-status-todo">{stats.todo}</span>
                </div>
                <div className="flex justify-between items-center text-sidebar-foreground">
                  <span>In Progress</span>
                  <span className="font-mono font-medium text-status-progress">{stats.inProgress}</span>
                </div>
                <div className="flex justify-between items-center text-sidebar-foreground">
                  <span>Done</span>
                  <span className="font-mono font-medium text-status-done">{stats.done}</span>
                </div>
              </div>
            </SidebarGroupContent>
          </SidebarGroup>
        )}
      </SidebarContent>

      <SidebarFooter className="p-3">
        {!collapsed && (
          <p className="text-[10px] text-sidebar-foreground/50 text-center">
            SmartTask v1.0
          </p>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
