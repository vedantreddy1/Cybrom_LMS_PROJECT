'use client'

import { useEffect, useState } from 'react'
import { AnimatedTestimonials } from '@/components/ui/animated-testimonialslive'

type Testimonial = {
  quote: string
  name: string
  designation: string
  src: string
    companylogo:string;
}

const STORAGE_KEY = 'student_placements_cache_v1'

export function StudentPlacementsCarousel() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [loading, setLoading] = useState(true)

  // ✅ Load from localStorage instantly
  useEffect(() => {
    const cached = localStorage.getItem(STORAGE_KEY)
    if (cached) {
      try {
        const parsed = JSON.parse(cached)
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTestimonials(parsed)
          setLoading(false)
        }
      } catch (e) {
        console.error('Invalid cache data:', e)
      }
    }

    // Fetch fresh data in background
    fetch('/api/studentplacementrecord')
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data?.data)) {
          const mapped: Testimonial[] = data.data.map((item: any) => ({
            quote: item.reviews || 'No feedback provided.',
            name: item.studentname || 'Anonymous',
            designation: item?.designation,
            src: item?.studentimage ,
            companylogo:item?.companylogo
          }))
          setTestimonials(mapped)
          localStorage.setItem(STORAGE_KEY, JSON.stringify(mapped))
        } else {
          console.error('Unexpected response format:', data)
        }
      })
      .catch((err) => {
        console.error('Failed to fetch testimonials:', err)
      })
      .finally(() => setLoading(false))
  }, [])

  if (loading && testimonials.length === 0) {
    return (
      <div className="flex justify-center items-center py-10">
        <p className="text-gray-400 animate-pulse">Loading testimonials...</p>
      </div>
    )
  }

  return <AnimatedTestimonials testimonials={testimonials} />
}
