import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function Logo({ className, showTagline = false }: LogoProps) {
  return (
    <div className={cn("flex flex-col items-start group", className)}>
      <div className="flex items-center leading-none select-none">
        <div className="relative flex items-center">
          <span className="text-[1.3em] font-black text-accent transform -rotate-12 inline-block">e</span>
          <div className="w-px h-8 bg-border mx-2 opacity-50 hidden sm:block" />
          <span className="text-[1.1em] font-extrabold text-primary tracking-tighter flex items-center">
            CLIQS
            <div className="ml-1 flex items-center">
              <div className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            </div>
          </span>
        </div>
      </div>
      {showTagline && (
        <span className="text-[0.42em] italic font-semibold text-primary/80 mt-1 uppercase tracking-[0.2em] ml-1">
          Building brands digitally!
        </span>
      )}
    </div>
  )
}
