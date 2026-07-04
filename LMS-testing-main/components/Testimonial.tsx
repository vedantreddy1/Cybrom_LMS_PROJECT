"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { toast } from "sonner"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Marquee } from "@/components/magicui/marquee"
import { RetroGrid } from "@/components/magicui/retro-grid"
import { Skeleton } from "@/components/ui/skeleton"

interface Testimonial {
  slug: string
  branch?: string
  bgcolor?: string
  image: string
  logo?: string
}

interface TestimonialDoc {
  _id: string
  title: string
  description: string
  testimonials: Testimonial[]
}

interface SubprogramViewerProps {
  slug: string
}

export default function RetroGridDemo({ slug }: SubprogramViewerProps) {
  const [testimonialDoc, setTestimonialDoc] = useState<TestimonialDoc | null>(null)
  const [loading, setLoading] = useState(true)
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      try {
        const response = await axios.get(`${api}/api/testimonial`)
        const data = response.data?.data[0]

        
        setTestimonialDoc(data || null)
      } catch (error: any) {
      
        toast.error(error?.response?.data?.message || "Failed to load testimonials ❌")
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [api])

  // ✅ Filter testimonials by slug
  const filteredTestimonials =
    testimonialDoc?.testimonials?.filter((item) => item.slug === slug) ?? []



  return (
    <section className="relative w-full overflow-hidden flex flex-col items-center bg-background">
      {/* Title */}
      {testimonialDoc?.title && (
        <h2 className="text-2xl md:text-3xl font-bold text-center mt-2">
          <span className="text-orange-400">{testimonialDoc.title}</span>
        </h2>
      )}

      {/* Top RetroGrid */}
      <div className="h-[150px] sm:h-[180px] w-full rotate-180 bg-background">
        <RetroGrid className="absolute inset-0 z-10" opacity={0.6} />
      </div>

      {/* Testimonials Marquee */}
      <div className="relative max-w-full -mt-20 z-10">
        {loading ? (
          // ✅ Skeleton while loading
          <Marquee className="gap-6 p-4 sm:p-8">
            {[...Array(5)].map((_, i) => (
              <Card
                key={i}
                className="relative flex flex-col items-center justify-center 
                           w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 
                           rounded-2xl shadow-md border"
              >
                <div className="absolute -top-8 flex items-center justify-center">
                  <Skeleton className="h-20 w-20 rounded-full" />
                </div>
                <CardContent className="flex flex-col items-center text-center mt-10">
                  <Skeleton className="h-4 w-20 mb-2" />
                  <Skeleton className="h-4 w-16" />
                </CardContent>
              </Card>
            ))}
          </Marquee>
        ) : filteredTestimonials.length > 0 ? (
          // ✅ Show only filtered testimonials
          <Marquee className="gap-6 p-4 sm:p-8">
            {filteredTestimonials.map((item, index) => (
              <Card
                key={index}
                className="relative flex flex-col items-center justify-center 
                           w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 
                           rounded-2xl shadow-md border hover:shadow-lg transition-shadow"
              >
                {/* Student Image */}
                {item.image && (
                  <div className="absolute -top-8 flex items-center justify-center">
                    <Image
                      src={item.image}
                      alt={item.slug}
                      width={90}
                      height={90}
                      className="rounded-full border object-cover"
                    />
                  </div>
                )}

                <CardContent className="flex flex-col items-center text-center mt-10">
                  {/* Logo */}
                  {item.logo && (
                    <Image
                      src={item.logo}
                      alt={`${item.slug} logo`}
                      width={100}
                      height={50}
                      className="object-contain"
                    />
                  )}

                  {/* Branch */}
                  {item.branch && (
                    <p className="text-xs sm:text-sm md:text-base text-muted-foreground">
                      {item.branch}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </Marquee>
        ) : null}
      </div>

      {/* Bottom RetroGrid */}
      <div className="h-[150px] sm:h-[150px] w-full overflow-visible">
        <RetroGrid className="absolute inset-0" opacity={0.7} />
      </div>
    </section>
  )
}
