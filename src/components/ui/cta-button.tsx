import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface CTAButtonProps {
  className?: string;
  size?: "default" | "sm" | "lg" | "icon";
  showSubtext?: boolean;
}

export function CTAButton({ className, size = "lg", showSubtext = true }: CTAButtonProps) {
  return (
    <div className={cn("flex flex-col items-center gap-3 w-full sm:w-auto", className)}>
      <Button 
        size={size} 
        className="bg-accent hover:bg-accent/90 text-white font-semibold text-lg px-8 py-6 rounded-xl w-full sm:w-auto shadow-lg hover:shadow-xl transition-all active:scale-[0.98]"
        asChild
      >
        <a href="#booking">Book Your Free Strategy Call</a>
      </Button>
      {showSubtext && (
        <p className="text-sm text-muted-foreground font-medium italic">
          No long forms. Just share a few details and pick a time that works for you.
        </p>
      )}
    </div>
  )
}