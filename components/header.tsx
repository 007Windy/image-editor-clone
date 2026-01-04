import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🍌</span>
          <span className="font-bold text-xl">Nano Banana</span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          <a href="#editor" className="text-sm font-medium hover:text-accent transition-colors">
            Editor
          </a>
          <a href="#features" className="text-sm font-medium hover:text-accent transition-colors">
            Features
          </a>
          <a href="#showcase" className="text-sm font-medium hover:text-accent transition-colors">
            Showcase
          </a>
          <a href="#reviews" className="text-sm font-medium hover:text-accent transition-colors">
            Reviews
          </a>
          <a href="#faq" className="text-sm font-medium hover:text-accent transition-colors">
            FAQ
          </a>
        </nav>

        <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Start Editing</Button>
      </div>
    </header>
  )
}
