import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const showcaseItems = [
  {
    title: "Ultra-Fast Mountain Generation",
    description: "Created in 0.8 seconds with optimized neural engine",
    image: "/mountain-landscape.png",
    badge: "Nano Banana Speed",
  },
  {
    title: "Instant Garden Creation",
    description: "Complex scene rendered in milliseconds using advanced technology",
    image: "/lush-garden-with-flowers.jpg",
    badge: "Nano Banana Speed",
  },
  {
    title: "Real-time Beach Synthesis",
    description: "Delivers photorealistic results at lightning speed",
    image: "/tropical-beach-sunset.png",
    badge: "Nano Banana Speed",
  },
  {
    title: "Rapid Aurora Generation",
    description: "Advanced effects processed instantly with AI",
    image: "/northern-lights-aurora.png",
    badge: "Nano Banana Speed",
  },
]

export function ShowcaseSection() {
  return (
    <section id="showcase" className="py-20 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Showcase</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Lightning-Fast AI Creations. See what Nano Banana generates in milliseconds.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {showcaseItems.map((item, index) => (
            <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
              <img src={item.image || "/placeholder.svg"} alt={item.title} className="w-full h-64 object-cover" />
              <div className="p-6">
                <div className="inline-block px-3 py-1 rounded-full bg-accent/20 text-accent-foreground text-sm font-medium mb-3">
                  {item.badge}
                </div>
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{item.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <p className="text-lg mb-6">Experience the power of Nano Banana yourself</p>
          <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
            Try Nano Banana Generator
            <span className="ml-2">🍌</span>
          </Button>
        </div>
      </div>
    </section>
  )
}
