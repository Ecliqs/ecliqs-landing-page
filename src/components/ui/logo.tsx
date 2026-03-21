import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function Logo({ className, showTagline = false }: LogoProps) {
  return (
    <div className={cn("flex flex-col items-start select-none", className)}>
      <div className="flex items-center gap-1">
        <span className="text-3xl font-black text-accent leading-none">e</span>
        <span className="text-2xl font-black text-primary tracking-tighter leading-none">CLIQS</span>
        <div className="h-1.5 w-1.5 rounded-full bg-accent mt-auto mb-1 animate-pulse" />
      </div>
      {showTagline && (
        <span className="text-[10px] font-bold text-primary/70 uppercase tracking-[0.25em] mt-1 ml-0.5">
          Building brands digitally!
        </span>
      )}
    </div>
  )
}
