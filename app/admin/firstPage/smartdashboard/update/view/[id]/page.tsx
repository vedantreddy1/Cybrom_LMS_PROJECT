'use client'

import React, { useEffect, useState, useCallback } from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import axios from "axios"
import { useParams } from "next/navigation"
import Link from "next/link"
import { toast } from "sonner"
import Image from "next/image"
import { Label } from "@/components/ui/label"

type ContentData = {
  _id: string
  title: string
  description: string
  image: string
}

type SmartDashboardData = {
  _id: string
  slug: string
  title: string
  description: string
  contents: ContentData[]
  createdAt: string
  updatedAt: string
}

export default function SmartDashboardViewPage() {
  const [dashboardData, setDashboardData] = useState<SmartDashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  const params = useParams()
  const id = params.id as string
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const loadDashboard = useCallback(async () => {
    try {
      const res = await axios.get(`${api}/api/smartdashboard/${id}`)
      const data = res.data?.data as SmartDashboardData
      setDashboardData(data)
    } catch (err) {
      console.error(err)
      toast.error("Failed to load Smart Dashboard ❌")
    } finally {
      setLoading(false)
    }
  }, [api, id])

  useEffect(() => {
    loadDashboard()
  }, [loadDashboard])

  if (loading) {
    return <section className="absolute inset-0 flex items-center justify-center">Loading dashboard data...</section>;
  }

  if (!dashboardData) {
    return <section className="p-4">No dashboard found</section>
  }

  return (
    <section className="p-4 space-y-4">
      {/* Back button */}
      <Card>
        <CardHeader>
          <Button className="w-fit">
            <Link href="/admin/firstPage/smartdashboard">See All Dashboards</Link>
          </Button>
        </CardHeader>
      </Card>

      {/* Dashboard Details */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-bold">{dashboardData.title}</h2>
        </CardHeader>
        <CardContent className="space-y-4">

          {/* Description */}
          <div>
            <Label>Description</Label>
            <p>{dashboardData.description}</p>
          </div>

          {/* Contents */}
          <div className="space-y-4">
            <Label>Contents</Label>
            {dashboardData.contents.map((item) => (
              <Card key={item._id} className="p-3 border rounded-md shadow-sm">
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
                {item.image && (
                  <Image
                    src={item.image}
                    alt={item.title}
                    width={300}
                    height={200}
                    className="mt-2 object-contain rounded-md"
                  />
                )}
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
