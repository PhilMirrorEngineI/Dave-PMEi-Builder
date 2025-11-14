import { Button } from "@/components/ui/button";
import { Timeline } from "@/components/custom/Timeline";
import { Sparkles, Brain, Target, Lightbulb } from "lucide-react";

export default function Home() {
  return (
    <main className="flex-1 overflow-auto">
      {/* Hero Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-br from-background via-background to-accent/20">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <div className="flex justify-center mb-4">
                <Sparkles className="h-16 w-16 text-primary" />
              </div>
              <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl/none">
                Dave-PMEi-Builder
              </h1>
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
                AI-assisted reflective workspace for cognitive project management.
                Mirror → Archive → Spiral → Seal your thoughts into actionable insights.
              </p>
            </div>
            <div className="space-x-4">
              <Button size="lg">
                Start New Reflection
              </Button>
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* PMEi Phases Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              The PMEi Reflection Cycle
            </h2>
            <p className="mt-4 text-muted-foreground md:text-lg">
              Four phases of cognitive transformation
            </p>
          </div>
          
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Sparkles,
                title: "Mirror",
                description: "Reflect on current state and capture initial thoughts",
                color: "text-blue-500",
              },
              {
                icon: Brain,
                title: "Archive",
                description: "Document insights, patterns, and key observations",
                color: "text-purple-500",
              },
              {
                icon: Target,
                title: "Spiral",
                description: "Iterate and refine through continuous improvement",
                color: "text-green-500",
              },
              {
                icon: Lightbulb,
                title: "Seal",
                description: "Crystallize learnings and complete the cycle",
                color: "text-amber-500",
              },
            ].map((phase, index) => (
              <div
                key={index}
                className="flex flex-col items-center space-y-2 rounded-lg border border-border bg-card p-6 transition-all hover:shadow-lg hover:border-primary/50"
              >
                <phase.icon className={`h-12 w-12 ${phase.color}`} />
                <h3 className="text-xl font-bold">{phase.title}</h3>
                <p className="text-sm text-muted-foreground text-center">
                  {phase.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <Timeline />
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full py-12 md:py-24 lg:py-32 bg-muted/50">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-center space-y-4 text-center">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Ready to Transform Your Workflow?
              </h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl">
                Start your cognitive project management journey today.
              </p>
            </div>
            <Button size="lg" className="gap-2">
              <Sparkles className="h-5 w-5" />
              Begin Your First Reflection
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
