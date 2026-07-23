"use client"

import React, { useEffect, useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup, SelectLabel } from "@/components/ui/select"
import Image from "next/image"
import axios from "axios"
import { toast } from "sonner"
import { useParams, useRouter } from "next/navigation"

type FormValues = {
  slug: string
  bgcolor: string
  branch: string
  logo?: File | string | null
  image?: File | string | null
  name?:string
}


export default function UpdateTestimonialItem() {
  const { register, handleSubmit, control, setValue, watch } = useForm<FormValues>({
    defaultValues: { slug: "", name:"", bgcolor: "#ffffff", branch: "", logo: null, image: null }
  })

  const watchedLogo = watch("logo")
  const watchedImage = watch("image")
  const [loading, setLoading] = useState(false)
  const [initialLoading, setInitialLoading] = useState(true)
  const router = useRouter()
  const params = useParams();
  const id = params.id as string;
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  // Fetch existing data
  useEffect(() => {
    const fetchItem = async () => {
      try {
        const res = await axios.get(`${api}/api/testimonialitem/${id}`)
        const data = res.data.data
        setValue("slug", data.slug)
        setValue("name", data.name)
        setValue("branch", data.branch)
        setValue("bgcolor", data.bgcolor)
        setValue("logo", data.logo || null)
        setValue("image", data.image || null)
      } catch (err) {
        console.error(err)
        toast.error("Failed to load TestimonialItem ❌")
      } finally {
        setInitialLoading(false)
      }
    }
    fetchItem()
  }, [id, setValue])

  const uploadToCloudinary = async (file: File, folder: string) => {
    const formData = new FormData()
    formData.append("file", file)
    formData.append("folder", folder)
    const response = await axios.post(`${api}/api/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" }
    })
    return response.data?.secure_url
  }

  const onSubmit = async (data: FormValues) => {
    setLoading(true)
    try {
      let logoUrl: string | undefined = typeof data.logo === "string" ? data.logo : undefined
      let imageUrl: string | undefined = typeof data.image === "string" ? data.image : undefined

      if (data.logo && typeof data.logo !== "string") {
        logoUrl = await uploadToCloudinary(data.logo, "companies")
      }
      if (data.image && typeof data.image !== "string") {
        imageUrl = await uploadToCloudinary(data.image, "students")
      }

      await axios.patch(`${api}/api/testimonialitem/${id}`, {
        slug: data.slug,
        bgcolor: data.bgcolor,
        name:data.name,
        branch: data.branch,
        logo: logoUrl,
        image: imageUrl
      })

      toast.success("TestimonialItem updated successfully ✅")
      router.push("/admin/firstPage/testimonial") // adjust route as needed
    } catch (err) {
      console.error(err)
      toast.error("Failed to update TestimonialItem ❌")
    } finally {
      setLoading(false)
    }
  }

  if (initialLoading) return <p>Loading...</p>

  return (
    <section className="p-3 max-w-3xl mx-auto">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card className="p-6 rounded-2xl shadow-md">
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Slug */}
              {/* <div>
                <Label className="pb-2">Slug</Label>
                <Controller
                  control={control}
                  name="slug"
                  render={({ field }) => (
                    <Select value={field.value} onValueChange={field.onChange}>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a course" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Courses</SelectLabel>
                          <SelectItem value="mern">MERN</SelectItem>
                          <SelectItem value="java">Java</SelectItem>
                          <SelectItem value="python">Python</SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div> */}
 <div>
                <Label className="pb-2">Name</Label>
                <Input {...register("name")} placeholder="Enter name" />
              </div>
              {/* Branch */}
              <div>
                <Label className="pb-2">Branch</Label>
                <Input {...register("branch")} placeholder="Enter branch" />
              </div>

              {/* Background color */}
              <div>
                <Label className="pb-2">Background Color</Label>
                <Input type="color" {...register("bgcolor")} />
              </div>

              {/* Logo */}
              <div>
                <Label className="pb-2">Company Logo</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) setValue("logo", file, { shouldValidate: true })
                  }}
                />
                {watchedLogo && (
                  <Image
                    src={typeof watchedLogo === "string" ? watchedLogo : URL.createObjectURL(watchedLogo)}
                    alt="Logo preview"
                    className="h-16 w-16 mt-2 object-contain"
                    width={50}
                    height={50}
                  />
                )}
              </div>

              {/* Profile image */}
              <div>
                <Label className="pb-2">Profile Image</Label>
                <Input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0]
                    if (file) setValue("image", file, { shouldValidate: true })
                  }}
                />
                {watchedImage && (
                  <Image
                    src={typeof watchedImage === "string" ? watchedImage : URL.createObjectURL(watchedImage)}
                    alt="Profile preview"
                    className="h-16 w-16 mt-2 object-contain"
                    width={50}
                    height={50}
                  />
                )}
              </div>
            </div>

            <div className="flex justify-end">
              <Button type="submit" className="w-fit">
                {loading ? "Updating..." : "✅ Update TestimonialItem"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </section>
  )
}
