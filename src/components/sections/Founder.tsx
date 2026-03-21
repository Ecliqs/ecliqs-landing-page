import Image from "next/image"
import { PlaceHolderImages } from "@/lib/placeholder-images"

export function Founder() {
  const founderImage = PlaceHolderImages.find(img => img.id === "founder-portrait")?.imageUrl || ""

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="flex flex-col md:flex-row items-center gap-12 bg-white p-10 rounded-3xl border-2 border-primary/5 shadow-sm">
          <div className="relative w-48 h-48 md:w-64 md:h-64 shrink-0 rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
            <Image 
              src={founderImage} 
              alt="e-Cliqs Founder" 
              fill 
              className="object-cover"
              data-ai-hint="professional headshot"
            />
          </div>
          <div>
            <span className="text-accent font-black uppercase tracking-widest text-xs mb-3 block">Direct Access</span>
            <h2 className="font-headline text-3xl font-bold text-primary mb-6">Expertise Driven by Results</h2>
            <p className="text-primary/70 text-lg mb-8 leading-relaxed font-medium italic">
              "Lead generation shouldn't be a black box. At e-Cliqs, we believe in transparent, data-driven systems that deliver measurable ROI for founders and CXOs who are ready to scale."
            </p>
            <p className="font-black text-xl text-primary">Founder, e-Cliqs Consulting</p>
            <p className="text-accent font-bold">10+ Years of B2B Growth Expertise</p>
          </div>
        </div>
      </div>
    </section>
  )
}
