import React from "react";
import { Circle, CheckCircle2, Clock } from "lucide-react";

interface TimelineItem {
  id: string;
  title: string;
  description: string;
  status: "completed" | "active" | "pending";
  timestamp: string;
  phase: "Mirror" | "Archive" | "Spiral" | "Seal";
}

const sampleItems: TimelineItem[] = [
  {
    id: "1",
    title: "Initial Reflection",
    description: "Started new cognitive workspace",
    status: "completed",
    timestamp: "2 hours ago",
    phase: "Mirror",
  },
  {
    id: "2",
    title: "Documenting Insights",
    description: "Capturing key observations and patterns",
    status: "active",
    timestamp: "Currently active",
    phase: "Archive",
  },
  {
    id: "3",
    title: "Iterative Refinement",
    description: "Planning next iteration cycle",
    status: "pending",
    timestamp: "Upcoming",
    phase: "Spiral",
  },
];

export function Timeline() {
  return (
    <div className="w-full max-w-3xl mx-auto p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">Reflection Timeline</h2>
        <p className="text-muted-foreground">
          Track your cognitive journey through the PMEi cycle
        </p>
      </div>

      <div className="relative space-y-8">
        {/* Timeline line */}
        <div className="absolute left-[15px] top-2 bottom-2 w-[2px] bg-border" />

        {sampleItems.map((item) => (
          <div key={item.id} className="relative flex gap-4 group">
            {/* Timeline icon */}
            <div className="relative z-10 flex-shrink-0">
              {item.status === "completed" ? (
                <CheckCircle2 className="h-8 w-8 text-primary bg-background" />
              ) : item.status === "active" ? (
                <Clock className="h-8 w-8 text-blue-500 bg-background animate-pulse" />
              ) : (
                <Circle className="h-8 w-8 text-muted-foreground bg-background" />
              )}
            </div>

            {/* Content card */}
            <div className="flex-1 pb-8">
              <div className="rounded-lg border border-border bg-card p-4 transition-all hover:shadow-md hover:border-primary/50">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="font-semibold text-base">{item.title}</h3>
                    <span className="inline-flex items-center rounded-full px-2 py-1 text-xs font-medium bg-primary/10 text-primary mt-1">
                      {item.phase}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">
                    {item.timestamp}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
