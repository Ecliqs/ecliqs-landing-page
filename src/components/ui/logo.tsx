import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function Logo({ className, showTagline = false }: LogoProps) {
  return (
    <div className={cn("flex flex-col items-start", className)}>
      <div className="flex items-baseline leading-none select-none">
        <span className="text-[1.2em] font-extrabold text-accent">e</span>
        <span className="text-[1.1em] font-extrabold text-primary tracking-tight relative">
          CLIQS
          <svg 
            viewBox="0 0 100 100" 
            className="absolute -bottom-1 -right-3 w-4 h-4 text-accent fill-current transform rotate-[-15deg]"
            aria-hidden="true"
          >
            <path d="M10,10 L90,50 L10,90 L30,50 Z" />
          </svg>
        </span>
      </div>
      {showTagline && (
        <span className="text-[0.45em] italic font-medium text-primary mt-0.5 leading-tight">
          Building brands digitally!
        </span>
      )}
    </div>
  )
}
