import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export function Logo({ className, showTagline = false }: LogoProps) {
  return (
    <div className={cn("flex flex-col items-start select-none group", className)}>
      <div className="flex items-center">
        <span className="text-4xl font-black text-accent italic leading-none mr-0.5">e</span>
        <div className="flex flex-col">
          <span className="text-2xl font-black text-primary tracking-tighter leading-none">CLIQS</span>
          <div className="h-1 w-full bg-accent mt-0.5 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
        </div>
      </div>
      {showTagline && (
        <span className="text-[9px] font-bold text-primary/80 uppercase tracking-[0.3em] mt-1 whitespace-nowrap">
          Building brands digitally!
        </span>
      )}
    </div>
  )
}
