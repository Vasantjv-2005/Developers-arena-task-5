import { useState } from "react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { TaskList } from "@/components/TaskList";
import { TaskDetail } from "@/components/TaskDetail";
import { TaskForm } from "@/components/TaskForm";
import { DashboardView } from "@/components/DashboardView";
import { AIPlannerView } from "@/components/AIPlannerView";
import { Sparkles } from "lucide-react";

const Index = () => {
  const [activeView, setActiveView] = useState("tasks");

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar activeView={activeView} onViewChange={setActiveView} />

        <div className="flex-1 flex flex-col min-w-0">
          {/* Top bar */}
          <header className="h-12 flex items-center border-b border-border bg-card px-2 flex-shrink-0">
            <SidebarTrigger className="mr-2" />
            <span className="text-sm font-medium text-muted-foreground">
              {activeView === "dashboard" && "Dashboard"}
              {activeView === "tasks" && "Task Management"}
              {activeView === "ai" && "AI Planner"}
              {activeView === "settings" && "Settings"}
            </span>
          </header>

          {/* Content */}
          <main className="flex-1 flex min-h-0">
            {activeView === "dashboard" && (
              <div className="flex-1 overflow-y-auto">
                <DashboardView />
              </div>
            )}

            {activeView === "tasks" && (
              <>
                <div className="flex-1 min-w-[320px] max-w-xl border-r border-border">
                  <TaskList />
                </div>
                <div className="hidden lg:block w-[360px] flex-shrink-0">
                  <TaskDetail />
                </div>
              </>
            )}

            {activeView === "ai" && (
              <div className="flex-1 overflow-y-auto">
                <AIPlannerView />
              </div>
            )}

            {activeView === "settings" && (
              <div className="flex-1 p-6">
                <h1 className="text-2xl font-bold text-foreground mb-2">Settings</h1>
                <p className="text-sm text-muted-foreground">
                  Settings will be available once you connect your account.
                </p>
              </div>
            )}
          </main>
        </div>
      </div>

      <TaskForm />
    </SidebarProvider>
  );
};

export default Index;
