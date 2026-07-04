"use client"

import React, { useEffect, useState, useCallback } from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import axios from "axios"
import { useParams } from "next/navigation"
import Link from "next/link"
import { toast } from "sonner"
import Image from "next/image"
import { Label } from "@/components/ui/label"

type AlumniFormData = {
  slug: string;
  heading: string;
  companylogo: string[];
  alumni: {
    logo: string;
    title: string;
    description: string;
  }[];
  buttontext: string;
  buttonlink: string;
  image: string;
  bgimage: string;
};

export default function AlumniViewPage() {
  const [alumniData, setAlumniData] = useState<AlumniFormData | null>(null)
  const [loading, setLoading] = useState(true)

  const params = useParams()
  const id = params.id as string
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const loadAlumni = useCallback(async () => {
    try {
      const res = await axios.get(`${api}/api/alumni/${id}`)
      const data = res.data?.data as AlumniFormData
      setAlumniData(data)

    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [api, id])

  useEffect(() => {
    loadAlumni()
  }, [loadAlumni])

  if (loading) {
    return <section className="absolute inset-0 flex items-center justify-center">Loading alumni data...</section>;
  }

  return (
    <section className="p-4 space-y-4">
      {/* Back button */}
      <Card>
        <CardHeader>
          <Button className="w-fit">
            <Link href="/admin/firstPage/alumni">See All Alumni</Link>
          </Button>
        </CardHeader>
      </Card>

      {/* Alumni Details */}
      <Card>
        <CardHeader>
          <h2 className="text-xl font-bold">{alumniData?.heading}</h2>
        </CardHeader>
        <CardContent className="space-y-4">

          {/* Company Logos */}
          {alumniData?.companylogo?.length ? (
            <div className="flex flex-wrap gap-4">
              {alumniData.companylogo.map((item, index) => (
                <Image
                  key={index}
                  src={item}
                  alt={`Company Logo ${index + 1}`}
                  height={60}
                  width={100}
                  className="object-contain"
                />
              ))}
            </div>
          ) : null}

          {/* Images */}
          <div className="space-y-3">
            <Label>Image</Label>
            {alumniData?.image && (
              <Image
                src={alumniData.image}
                alt="Alumni Image"
                height={200}
                width={400}
                className="object-contain rounded-md"
              />
            )}

            <Label>Background Image</Label>
            {alumniData?.bgimage && (
              <Image
                src={alumniData.bgimage}
                alt="Background Image"
                height={150}
                width={300}
                className="object-contain rounded-md"
              />
            )}
          </div>

          {/* Alumni List */}
          <div>
            <Label className="block mb-2">Alumni</Label>
            {alumniData?.alumni.map((item, index) => (
              <section
                key={index}
                className="mb-4 border p-3 rounded-md shadow-sm"
              >
                <h3 className="font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
                <Image
                  src={item.logo}
                  height={50}
                  width={60}
                  alt="Alumni Logo"
                  className="object-contain mt-2"
                />
              </section>
            ))}
          </div>

          {/* Button */}
          <div className="pt-4">
            <Label className="block mb-2">Button</Label>
            <Button asChild>
              <Link
                href={alumniData?.buttonlink || "#"}
                target="_blank"
                rel="noopener noreferrer"
              >
                {alumniData?.buttontext || "Learn More"}
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  )
}
