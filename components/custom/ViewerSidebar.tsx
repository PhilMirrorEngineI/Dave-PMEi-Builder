import React from "react";
import { Button } from "@/components/ui/button";
import { 
  FolderOpen, 
  FileText, 
  Clock, 
  Sparkles,
  Archive,
  Repeat,
  Lock
} from "lucide-react";

export function ViewerSidebar() {
  const sections = [
    { icon: Sparkles, label: "Mirror", description: "Active reflections" },
    { icon: Archive, label: "Archive", description: "Stored insights" },
    { icon: Repeat, label: "Spiral", description: "Iterative growth" },
    { icon: Lock, label: "Seal", description: "Completed cycles" },
  ];

  return (
    <aside className="hidden md:flex h-full w-64 flex-col border-r border-border bg-background">
      <div className="p-4 border-b border-border">
        <h2 className="text-lg font-semibold mb-1">PMEi Workspace</h2>
        <p className="text-sm text-muted-foreground">Cognitive Project Management</p>
      </div>

      <div className="flex-1 overflow-auto p-4">
        <div className="space-y-6">
          {sections.map((section) => (
            <div key={section.label} className="space-y-2">
              <Button 
                variant="ghost" 
                className="w-full justify-start gap-2 hover:bg-accent"
              >
                <section.icon className="h-4 w-4" />
                <div className="flex flex-col items-start text-left">
                  <span className="text-sm font-medium">{section.label}</span>
                  <span className="text-xs text-muted-foreground">
                    {section.description}
                  </span>
                </div>
              </Button>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-2">
          <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2">
            Quick Access
          </div>
          <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
            <FolderOpen className="h-4 w-4" />
            <span className="text-sm">Projects</span>
          </Button>
          <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
            <FileText className="h-4 w-4" />
            <span className="text-sm">Documents</span>
          </Button>
          <Button variant="ghost" size="sm" className="w-full justify-start gap-2">
            <Clock className="h-4 w-4" />
            <span className="text-sm">Recent</span>
          </Button>
        </div>
      </div>

      <div className="p-4 border-t border-border">
        <Button variant="outline" size="sm" className="w-full">
          New Reflection
        </Button>
      </div>
    </aside>
  );
}
