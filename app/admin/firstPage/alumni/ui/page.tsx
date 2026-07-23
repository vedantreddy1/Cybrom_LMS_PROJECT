"use client"

import React, { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import axios from "axios"
import Link from "next/link"
import Image from "next/image"

type AlumniFormData = {
  slug: string
  heading: string
  companylogo: string[]
  alumni: {
    logo: string
    title: string
    description: string
  }[]
  buttontext: string
  buttonlink: string
  image: string
  bgimage: string
}

export default function AlumniUIPage() {
  const [alumniData, setAlumniData] = useState<AlumniFormData | null>(null)
  const [loading, setLoading] = useState(true)
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const loadData = async () => {
    try {
      const response = await axios.get(`${api}/api/alumni`)
      setAlumniData(response.data?.data[0] || null)
    } catch (err) {
      console.error("Error fetching alumni data", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  if (loading) {
    return (
      <section className="w-full px-6  bg-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {/* Left Skeleton */}
          <div className="space-y-6">
            <div className="flex gap-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <Skeleton key={i} className="h-10 w-24 rounded-md" />
              ))}
            </div>
            <Skeleton className="h-8 w-64" />
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="flex gap-3">
                  <Skeleton className="h-10 w-10 rounded-md" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-4 w-32" />
                    <Skeleton className="h-3 w-48" />
                  </div>
                </div>
              ))}
            </div>
            <Skeleton className="h-12 w-40 rounded-md" />
          </div>

          {/* Right Image Skeleton */}
          <div className="flex justify-center">
            <Skeleton className="h-[400px] w-[400px] rounded-lg" />
          </div>
        </div>
      </section>
    )
  }

  if (!alumniData) return null

  return (
    <>
      <div className="">
        <section
          className="relative p-12  w-full min-h-auto flex items-center justify-center "
          style={{
            backgroundImage: `url(${alumniData.bgimage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 " /> {/* overlay */}

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-10 max-w-full h-full items-center">
            {/* Left Content */}
            <article className="space-y-6">
              {/* Company Logos */}
              {alumniData.companylogo?.length > 0 && (
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  {alumniData.companylogo.map((item, index) => (
                    <Image
                      key={index}
                      src={item}
                      alt={`Company Logo ${index + 1}`}
                      height={100}
                      width={160}
                      className="object-contain rounded-md "
                      loading="lazy"
                    />
                  ))}
                </div>
              )}

              {/* Heading */}
              <h2 className="text-2xl text-orange-400 md:text-3xl font-bold">{alumniData.heading}</h2>

              {/* Alumni Details */}
              <div className="space-y-5">
                {alumniData.alumni.map((item, index) => (
                  <div key={index} className="flex gap-3 items-start">
                    <Image
                      src={item.logo}
                      height={40}
                      width={40}
                      alt={`${item.title} Logo`}
                      className="object-contain"
                      loading="lazy"
                    />
                    <div>
                      <h2 className="font-semibold text-white text-lg">{item.title}</h2>
                      <p className="text-gray-200 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA Button */}
              <div className="pt-6">
                <Button
                  asChild
                  className=" 
                        hidden sm:inline-flex  
                        px-4 py-2.5 
                        bg-[#DB5616]
                        rounded-xl 
                        hover:brightness-110
                        hover:bg-[#DB5616]
                    cursor-pointer
                        justify-center items-center 
                      shadow-[0px_4px_15px_rgba(0,0,0,0.15),inset_0px_4px_4px_rgba(255,255,255,0.35),inset_0px_-4px_4px_rgba(0,0,0,0.3)]
                        text-white text-base font-bold leading-normal 
                        transition-all duration-200 ease-in-out
                        
                        active:translate-y-[2px] 
                        active:shadow-[0px_2px_10px_rgba(0,0,0,0.25),inset_0px_2px_2px_rgba(255,255,255,0.25),inset_0px_-2px_2px_rgba(0,0,0,0.25)]
                      "
                >
                  <Link href={alumniData.buttonlink || "#"} target="_blank" rel="noopener noreferrer">
                    {alumniData.buttontext || "Join Now"}
                  </Link>
                </Button>
              </div>
            </article>

            {/* Right Images */}
            <div className="flex flex-wrap justify-center gap-6">
              {alumniData.image && (
                <Image
                  src={alumniData.image}
                  alt="Alumni Showcase"
                  height={500}
                  width={500}
                  className="object-contain rounded-lg shadow-lg"
                  priority
                />
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
