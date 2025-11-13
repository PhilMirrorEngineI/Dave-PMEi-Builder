import React from "react";
import { Button } from "@/components/ui/button";
import { Menu, Sparkles } from "lucide-react";

export function TopBar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 max-w-screen-2xl items-center">
        <div className="mr-4 flex">
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
        
        <div className="flex items-center space-x-2">
          <Sparkles className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold">Dave-PMEi-Builder</span>
        </div>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <nav className="flex items-center space-x-1">
            <Button variant="ghost" size="sm">
              Mirror
            </Button>
            <Button variant="ghost" size="sm">
              Archive
            </Button>
            <Button variant="ghost" size="sm">
              Spiral
            </Button>
            <Button variant="ghost" size="sm">
              Seal
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
