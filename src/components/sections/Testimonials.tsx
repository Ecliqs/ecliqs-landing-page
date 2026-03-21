"use client"

import * as React from "react"
import { Quote } from "lucide-react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Card, CardContent } from "@/components/ui/card"
import Autoplay from "embla-carousel-autoplay"

export function Testimonials() {
  const testimonials = [
    {
      name: "Praveen Reddy",
      company: "Maa Booking",
      role: "Founder",
      text: "We partnered with Ecliqs Consulting for SEO and Meta Ads, and the results were excellent. Mudita and her team were professional, responsive, and really understood our goals. Our website wasn’t visible on Google initially, but within a few months, it started ranking on top for most keywords.",
    },
    {
      name: "Tanvi Chopra",
      company: "Slate Ventures",
      role: "Founder",
      text: "Before working with Ecliqs we didn't have a clear strategy but they helped us realize the ROI of a smart social media plan. They don’t just do what we ask verbatim; they ask questions to get to the root of our goals, offering proactive strategy and becoming an extension of our team.",
    },
    {
      name: "Kanika Jain",
      company: "Ikaanya",
      role: "Founder",
      text: "Doing paid ads and SEO with them for more than a year now. Very professional. I am very happy with the team. Very knowledgeable. We are getting great returns on our marketing spend consistently.",
    },
    {
      name: "Arjun Mehta",
      company: "TechVantage Solutions",
      role: "CEO",
      text: "e-Cliqs transformed our outbound strategy. We went from cold-calling blindly to having a predictable pipeline of enterprise-level B2B leads. Their data-driven approach is second to none.",
    },
    {
      name: "Sarah Jenkins",
      company: "LogiScale Int'l",
      role: "Growth Lead",
      text: "Working with the e-Cliqs team gave us access to markets we thought were unreachable. Their targeted paid strategies delivered a 4x ROI on our ad spend in just one quarter.",
    },
    {
      name: "David Chen",
      company: "BuildSmart",
      role: "Managing Director",
      text: "The transparency in their reporting and the quality of leads generated have made them an indispensable partner for our global expansion. They truly understand B2B complexities.",
    }
  ]

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  return (
    <section className="py-24 bg-primary/5 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">Client Success Stories</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Trusted by founders and CXOs worldwide to build predictable acquisition engines.
          </p>
        </div>

        <Carousel
          plugins={[plugin.current]}
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/3">
                <Card className="h-full border border-primary/10 bg-white hover:shadow-lg transition-shadow">
                  <CardContent className="flex flex-col h-full p-8">
                    <Quote className="h-8 w-8 text-accent mb-6 opacity-50" />
                    <p className="text-sm md:text-base text-foreground leading-relaxed mb-8 flex-grow italic">
                      "{testimonial.text}"
                    </p>
                    <div className="mt-auto pt-6 border-t border-primary/5">
                      <p className="font-bold text-primary">{testimonial.name}</p>
                      <p className="text-xs font-bold text-accent uppercase tracking-widest mt-1">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-4 mt-12 md:hidden">
            <CarouselPrevious className="relative translate-y-0 left-0" />
            <CarouselNext className="relative translate-y-0 right-0" />
          </div>
          <div className="hidden md:block">
            <CarouselPrevious className="-left-12 border-primary/10" />
            <CarouselNext className="-right-12 border-primary/10" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
