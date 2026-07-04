"use client"

import React, { useEffect, useState } from "react"
import axios from "axios"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { Label } from "@/components/ui/label"

interface TestimonialItem {
  _id: string
  slug: string
  bgcolor: string
  branch: string
  logo: string
  image: string
  createdAt: string
  updatedAt: string
}

export default function UpdateTestimonialItem() {
  const [initialLoading, setInitialLoading] = useState(true)
  const [data, setData] = useState<TestimonialItem | null>(null)
  const router = useRouter()
  const params = useParams()
  const id = params.id as string
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  // Fetch existing data
  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await axios.get(`${api}/api/testimonialitem/${id}`)
        setData(res.data.data)
      } catch (err) {
        console.error(err)
        toast.error("Failed to load TestimonialItem ❌")
      } finally {
        setInitialLoading(false)
      }
    }
    if (id) fetchItem()
  }, [id, api])

  if (initialLoading) return <p>Loading...</p>
  if (!data) return <p>No data found ❌</p>

  return (
    <section className="p-3 max-w-3xl mx-auto">
      {/* ✅ Page Title */}
      <h1 className="text-2xl font-bold mb-5 text-center">
        Testimonial Item Details
      </h1>

      <Card className="max-w-sm mx-auto shadow-lg rounded-2xl overflow-hidden">
        <CardHeader
          className="text-center p-4"
          style={{ backgroundColor: data.bgcolor }}
        >
          <CardTitle className="text-white text-xl font-bold capitalize">
           Slug : {data.slug}
          </CardTitle>
          <p className="text-sm text-white/80">Branch : {data.branch}</p>
        </CardHeader>

          <Label>Student Image</Label>
        <CardContent className="p-6 flex flex-col items-center space-y-4">
          {/* Profile Image */}
          {data.image && (
            <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md -mt-12">
              <Image
                src={data.image}
                alt={`${data.slug} profile`}
                width={96}
                height={96}
                className="object-cover w-full h-full"
              />
            </div>
          )}

          {/* Logo */}
          <Label>Company Logo</Label>
          {data.logo && (
            <div className="w-20 h-20 flex items-center justify-center">
              <Image
                src={data.logo}
                alt={`${data.slug} logo`}
                width={80}
                height={80}
                className="object-contain"
              />
            </div>
          )}

          {/* Meta Info */}
          <div className="text-center space-y-1">
            <p className="text-xs text-gray-500">
              Created: {new Date(data.createdAt).toLocaleDateString()}
            </p>
            <p className="text-xs text-gray-500">
              Updated: {new Date(data.updatedAt).toLocaleDateString()}
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
