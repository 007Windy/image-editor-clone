import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 px-4 overflow-hidden">
      {/* Banana decorations */}
      <div className="absolute top-20 right-10 text-6xl opacity-20 rotate-12 animate-float">🍌</div>
      <div
        className="absolute bottom-10 left-10 text-8xl opacity-10 -rotate-12 animate-float"
        style={{ animationDelay: "1s" }}
      >
        🍌
      </div>
      <div
        className="absolute top-1/2 right-1/4 text-4xl opacity-15 rotate-45 animate-float"
        style={{ animationDelay: "2s" }}
      >
        🍌
      </div>

      <div className="container mx-auto max-w-5xl text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-accent-foreground mb-6">
          <span className="text-sm font-medium">🍌 The AI model that outperforms competitors</span>
          <ArrowRight className="w-4 h-4" />
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">Nano Banana</h1>

        <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-3xl mx-auto leading-relaxed">
          Transform any image with simple text prompts. Advanced AI delivers consistent character editing and scene
          preservation. Experience the future of image editing.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8">
            Start Editing
            <span className="ml-2">🍌</span>
          </Button>
          <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
            View Examples
          </Button>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <span className="text-accent">✓</span>
            <span>One-shot editing</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-accent">✓</span>
            <span>Multi-image support</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-accent">✓</span>
            <span>Natural language</span>
          </div>
        </div>
      </div>
    </section>
  )
}
