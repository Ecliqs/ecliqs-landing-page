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
      text: "We partnered with Ecliqs Consulting for SEO and Meta Ads, and the results were excellent. Mudita and her team were professional, responsive, and really understood our goals. Our website wasn’t visible on Google initially, but within a few months, it started ranking on top for most keywords. Their ad strategy helped us scale up to 6x efficiently.",
    },
    {
      name: "Tanvi Chopra",
      company: "Slate Ventures",
      role: "Founder",
      text: "Before working with Ecliqs we didn't have a clear strategy for our social media goals but they helped us realize the value and ROI of a smart social media plan. They've us articulate our ‘brand voice’ and better identify who our audience is. What we loved about Ecliqs is that they don’t just do what we ask verbatim. They ask questions to get to the root of our goals, offering direction and a proactive strategy. They have worked with us in a way that we can truly call them a partner because they have become an extension of our team",
    },
    {
      name: "Kanika Jain",
      company: "Ikaanya",
      role: "Founder",
      text: "Doing paid ads and SEO with them for more than a year now. Very professional. I am very happy with the team. Very knowledgeable. We are getting great returns.",
    },
  ]

  const plugin = React.useRef(
    Autoplay({ delay: 5000, stopOnInteraction: true })
  )

  return (
    <section className="py-24 bg-primary/[0.02] relative overflow-hidden">
      <div className="container mx-auto px-6 max-w-5xl">
        <div className="text-center mb-16">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary mb-4">Client Love & Success Stories</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Hear from the founders and CXOs who have scaled their businesses with our lead generation systems.
          </p>
        </div>

        <Carousel
          plugins={[plugin.current]}
          className="w-full"
          onMouseEnter={plugin.current.stop}
          onMouseLeave={plugin.current.reset}
        >
          <CarouselContent>
            {testimonials.map((testimonial, index) => (
              <CarouselItem key={index}>
                <div className="p-1">
                  <Card className="border-none shadow-none bg-transparent">
                    <CardContent className="flex flex-col items-center text-center p-6 md:p-12">
                      <Quote className="h-12 w-12 text-accent/20 mb-8" />
                      <p className="text-xl md:text-2xl font-medium text-foreground italic leading-relaxed mb-10">
                        "{testimonial.text}"
                      </p>
                      <div className="pt-6 border-t border-border/50 w-24 mb-6" />
                      <div>
                        <p className="font-bold text-primary text-xl">{testimonial.name}</p>
                        <p className="text-sm font-semibold text-accent uppercase tracking-widest mt-1">
                          {testimonial.role}, {testimonial.company}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="hidden md:block">
            <CarouselPrevious className="-left-12 border-primary/20 hover:bg-primary/5" />
            <CarouselNext className="-right-12 border-primary/20 hover:bg-primary/5" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
