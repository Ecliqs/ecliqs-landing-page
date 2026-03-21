import { Logo } from "@/components/ui/logo"
import { Button } from "@/components/ui/button"

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Logo className="text-2xl" showTagline />
        <nav className="hidden md:flex items-center gap-8">
          <a href="#how-it-works" className="text-sm font-medium hover:text-accent transition-colors">How It Works</a>
          <a href="#case-studies" className="text-sm font-medium hover:text-accent transition-colors">Case Studies</a>
          <a href="#testimonials" className="text-sm font-medium hover:text-accent transition-colors">Client Love</a>
          <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-white" asChild>
            <a href="#booking">Book Strategy Call</a>
          </Button>
        </nav>
      </div>
    </header>
  )
}
