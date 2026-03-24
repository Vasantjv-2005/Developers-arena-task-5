import { useState } from "react";
import { Sparkles, Loader2, Plus, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useTaskStore } from "@/store/taskStore";
import { useToast } from "@/hooks/use-toast";

interface Suggestion {
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
}

const mockSuggestions: Record<string, Suggestion[]> = {
  default: [
    { title: "Break down the project into milestones", description: "Define 3-5 key milestones with clear deliverables and deadlines.", priority: "high" },
    { title: "Set up project documentation", description: "Create README, architecture docs, and contribution guidelines.", priority: "medium" },
    { title: "Create a testing strategy", description: "Define unit, integration, and E2E testing approach with coverage targets.", priority: "medium" },
    { title: "Schedule weekly reviews", description: "Set up recurring check-ins to track progress and blockers.", priority: "low" },
  ],
};

export function AIPlannerView() {
  const [input, setInput] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const addTask = useTaskStore((s) => s.addTask);
  const { toast } = useToast();

  const generateSuggestions = async () => {
    if (!input.trim()) return;
    setIsLoading(true);

    // Mock AI delay
    await new Promise((r) => setTimeout(r, 1500));
    setSuggestions(mockSuggestions.default);
    setIsLoading(false);
  };

  const addSuggestionAsTask = (suggestion: Suggestion) => {
    addTask({
      title: suggestion.title,
      description: suggestion.description,
      priority: suggestion.priority,
      status: "todo",
      deadline: null,
    });
    toast({
      title: "Task created",
      description: `"${suggestion.title}" added to your tasks.`,
    });
  };

  return (
    <div className="p-6 max-w-3xl space-y-6">
      <div>
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="h-5 w-5 text-accent" />
          <h1 className="text-2xl font-bold text-foreground">AI Planner</h1>
        </div>
        <p className="text-sm text-muted-foreground">
          Describe your goal and get smart task suggestions
        </p>
      </div>

      <div className="space-y-3">
        <Textarea
          placeholder="e.g. I need to launch a new marketing website by next month..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          rows={4}
          className="text-sm resize-none"
        />
        <Button
          onClick={generateSuggestions}
          disabled={!input.trim() || isLoading}
          className="gradient-primary text-primary-foreground"
        >
          {isLoading ? (
            <>
              <Loader2 className="h-4 w-4 mr-2 animate-spin" /> Generating...
            </>
          ) : (
            <>
              <Sparkles className="h-4 w-4 mr-2" /> Generate Tasks
            </>
          )}
        </Button>
      </div>

      {suggestions.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-priority-medium" />
            <h2 className="text-sm font-semibold text-foreground">Suggested Tasks</h2>
          </div>
          {suggestions.map((s, i) => (
            <Card key={i} className="shadow-card border-border animate-fade-in-up" style={{ animationDelay: `${i * 80}ms` }}>
              <CardContent className="p-4 flex items-start justify-between gap-3">
                <div className="flex-1">
                  <h3 className="text-sm font-medium text-foreground">{s.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{s.description}</p>
                  <span
                    className={`inline-block mt-2 text-[10px] font-medium px-2 py-0.5 rounded-full ${
                      s.priority === "high"
                        ? "bg-priority-high/10 text-priority-high"
                        : s.priority === "medium"
                        ? "bg-priority-medium/10 text-priority-medium"
                        : "bg-priority-low/10 text-priority-low"
                    }`}
                  >
                    {s.priority}
                  </span>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-shrink-0"
                  onClick={() => addSuggestionAsTask(s)}
                >
                  <Plus className="h-3.5 w-3.5 mr-1" /> Add
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
