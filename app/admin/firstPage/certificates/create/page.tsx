"use client"

import { useForm } from "react-hook-form"
import { useState, useEffect } from "react"
import axios from "axios"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import Link from "next/link"
import DownloadCSVButton from "../components/csvfilecreator/page"
import Papa from "papaparse"
import * as XLSX from "xlsx"
import Image from "next/image"
import { Textarea } from "@/components/ui/textarea"

type CertificateFormData = {
  tabtitle: string
  logo: FileList | null
  subtitle: string
  title: string
  description: string
  certificate: FileList | null
  logoUrl?: string
  certificateUrl?: string
}

export default function CertificateForm() {
  const { register, handleSubmit, reset, watch, setValue } = useForm<CertificateFormData>()
  const [loading, setLoading] = useState(false)
  const [logoPreview, setLogoPreview] = useState<string | null>(null)
  const [certificatePreview, setCertificatePreview] = useState<string | null>(null)
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"
  const router = useRouter()

  const logoFile = watch("logo")
  const certificateFile = watch("certificate")

  // 🔹 Live preview for uploaded files
  useEffect(() => {
    if (logoFile && logoFile.length > 0) {
      setLogoPreview(URL.createObjectURL(logoFile[0]))
    }
  }, [logoFile])

  useEffect(() => {
    if (certificateFile && certificateFile.length > 0) {
      setCertificatePreview(URL.createObjectURL(certificateFile[0]))
    }
  }, [certificateFile])

  // 🔹 Submit form
  const onSubmit = async (data: CertificateFormData) => {
    try {
      setLoading(true)
      const formData = new FormData()
      formData.append("tabtitle", data.tabtitle)
      formData.append("subtitle", data.subtitle)
      formData.append("title", data.title)
      formData.append("description", data.description)
      if (data.certificate?.[0]) formData.append("certificate", data.certificate[0])
      if (data.logo?.[0]) formData.append("logo", data.logo[0])

      await axios.post(`${api}/api/certificate`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })

      toast.success("Certificate saved successfully!")
      reset()
      setLogoPreview(null)
      setCertificatePreview(null)
      router.push("/admin/firstPage/certificates")
    } catch (err) {
      toast.error("Failed to save certificate")
    } finally {
      setLoading(false)
    }
  }

  // 🔹 Handle Excel/CSV Upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const ext = file.name.split(".").pop()?.toLowerCase()

    if (ext === "csv") {
      Papa.parse(file, {
        header: true,
        complete: (result) => {
          if (result.data && result.data[0]) {
            const row: any = result.data[0]
            reset({
              tabtitle: row.tabtitle || "",
              subtitle: row.subtitle || "",
              title: row.title || "",
              description: row.description || "",
              logoUrl: row.logo || "",
              certificateUrl: row.certificate || "",
            })
            if (row.logo) setLogoPreview(row.logo)
            if (row.certificate) setCertificatePreview(row.certificate)
            toast.success("CSV imported successfully!")
          }
        },
      })
    } else if (ext === "xlsx" || ext === "xls") {
      const reader = new FileReader()
      reader.onload = (event) => {
        const data = new Uint8Array(event.target?.result as ArrayBuffer)
        const workbook = XLSX.read(data, { type: "array" })
        const sheetName = workbook.SheetNames[0]
        const worksheet = XLSX.utils.sheet_to_json(workbook.Sheets[sheetName])
        if (worksheet && worksheet[0]) {
          const row: any = worksheet[0]
          reset({
            tabtitle: row.tabtitle || "",
            subtitle: row.subtitle || "",
            title: row.title || "",
            description: row.description || "",
            logoUrl: row.logo || "",
            certificateUrl: row.certificate || "",
          })
          if (row.logo) setLogoPreview(row.logo)
          if (row.certificate) setCertificatePreview(row.certificate)
          toast.success("Excel file imported successfully!")
        }
      }
      reader.readAsArrayBuffer(file)
    } else {
      toast.error("Unsupported file format. Please upload CSV or Excel.")
    }
  }

  return (
    <section className="p-3">
      {/* Import Section */}
      <Card className="w-full rounded-md mb-2">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 w-full">
            <div>
              <Label htmlFor="faqFile" className="pb-1">
                Import Excel/CSV
              </Label>
              <Input
                id="faqFile"
                type="file"
                accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                onChange={handleFileUpload}
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <DownloadCSVButton />
              <Button asChild>
                <Link href="/admin/firstPage/certificates">See all Certificate</Link>
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Manual Entry Form */}
      <Card className="max-w-full p-3 shadow-md">
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
            <div>
              <Label className='pb-2'>Tab Title</Label>
              <Input {...register("tabtitle", { required: true })} placeholder="Enter Tab Title" />
            </div>

            <div>
              <Label className='pb-2'>Logo</Label>
              <Input
                type="file"
                {...register("logo")}
                accept=".jpg,.jpeg,.png,.svg"
              />
              {logoPreview && (
                <Image
                  src={logoPreview}
                  alt="Logo Preview"
                  height={128}
                  width={128}
                  className="mt-2 w-32 h-32 object-contain border"
                />
              )}
            </div>

            <div>
              <Label className='pb-2'>Subtitle</Label>
              <Input {...register("subtitle")} placeholder="Subtitle" />
            </div>

            <div>
              <Label className='pb-2'>Title</Label>
              <Input {...register("title")} placeholder="Title" />
            </div>

            <div>
              <Label className='pb-2'>Description</Label>
              <Textarea {...register("description")} placeholder="Description" />
            </div>

            <div>
              <Label className='pb-2'>Certificate File</Label>
              <Input
                type="file"
                {...register("certificate")}
                accept=".pdf,.jpg,.jpeg,.png,.svg"
              />
              {certificatePreview && certificateFile?.[0]?.type?.startsWith("image/") && (
                <Image
                  src={certificatePreview}
                  alt="Certificate Preview"
                  height={128}
                  width={128}
                  className="mt-2 w-48 h-48 object-contain border"
                />
              )}
              {certificateFile?.[0]?.type === "application/pdf" && certificatePreview && (
                <p className="mt-2">PDF selected: {certificateFile[0].name}</p>
              )}
            </div>

            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "✅ Save Certificate"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  )
}
