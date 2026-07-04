"use client"

import { useForm, useFieldArray } from "react-hook-form"
import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import axios from "axios"
import { toast } from "sonner"
import Link from "next/link"
import Image from "next/image"
import { Plus, Trash2, Upload, Loader2 } from "lucide-react"

type RecognizeFormData = {
  maintitle: string
  highlightWord: string
  subtitle: string
  title: string
  description: string
  button: string
  buttonlink: string
  otherrecognizetitle: string
  logo: { logo: string }[]
  cards: {
    icon: string
    title: string
    description: string
    bgcolor: string
  }[]
  companylogos: { logo: string }[]
  certificate: string
  bgimage: string
}

export default function RecognizeEditForm() {
  const router = useRouter()
  const params = useParams()
  const id = Array.isArray(params.id) ? params.id[0] : params.id



  const { register, handleSubmit, control, setValue, watch, formState: { errors } } = useForm<RecognizeFormData>({
    defaultValues: {
      maintitle: "",
      highlightWord: "",
      subtitle: "",
      title: "",
      description: "",
      button: "",
      buttonlink: "",
      otherrecognizetitle: "",
      logo: [],
      cards: [],
      companylogos: [],
      certificate: "",
      bgimage: ""
    }
  })

  const logoFields = useFieldArray({
    control,
    name: "logo"
  })

  const cardsFields = useFieldArray({
    control,
    name: "cards"
  })

  const companylogoFields = useFieldArray({
    control,
    name: "companylogos"
  })

  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState(new FormData())
  const [imagesPreview, setImagesPreview] = useState({
    logo: [] as string[],
    cards: [] as string[],
    companylogos: [] as string[],
    certificate: "",
    bgimage: ""
  })
  const [uploading, setUploading] = useState(false)

  // Load existing data
  useEffect(() => {
    if (!id) return

    const fetchData = async () => {
      try {
        const res = await axios.get(`/api/firstpage/recognised/${id}`)
        const data = res.data.data
        // Set form values
        Object.keys(data).forEach(key => {
          if (key === 'logo' || key === 'cards' || key === 'companylogos') {
            setValue(key as keyof RecognizeFormData, data[key])
          } else {
            setValue(key as keyof RecognizeFormData, data[key] || "")
          }
        })

        // Set image previews
        setImagesPreview({
          logo: data.logo?.map((l: any) => l.logo) || [],
          cards: data.cards?.map((c: any) => c.icon) || [],
          companylogos: data.companylogos?.map((l: any) => l.logo) || [],
          certificate: data.certificate || "",
          bgimage: data.bgimage || ""
        })
      } catch (err) {
        toast.error("Failed to load data")
      }
    }

    fetchData()
  }, [id, setValue])

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>, section: string, index?: number) => {
    const file = e.target.files?.[0]
    if (!file) return

    setUploading(true)
    try {
      const uploadForm = new FormData()
      uploadForm.append("file", file)
      uploadForm.append("folder", "recognize")

      const res = await axios.post(`/api/upload`, uploadForm, {
        headers: { "Content-Type": "multipart/form-data" }
      })

      const url = res.data.secure_url

      // Update preview
      if (section === "logo" && typeof index === "number") {
        const newPreviews = [...imagesPreview.logo]
        newPreviews[index] = url
        setImagesPreview({ ...imagesPreview, logo: newPreviews })
      } else if (section === "cards" && typeof index === "number") {
        const newPreviews = [...imagesPreview.cards]
        newPreviews[index] = url
        setImagesPreview({ ...imagesPreview, cards: newPreviews })
      } else if (section === "companylogos" && typeof index === "number") {
        const newPreviews = [...imagesPreview.companylogos]
        newPreviews[index] = url
        setImagesPreview({ ...imagesPreview, companylogos: newPreviews })
      } else if (section === "certificate") {
        setImagesPreview({ ...imagesPreview, certificate: url })
      } else if (section === "bgimage") {
        setImagesPreview({ ...imagesPreview, bgimage: url })
      }

      toast.success("Image uploaded")
    } catch (err) {
      toast.error("Upload failed")
    } finally {
      setUploading(false)
    }
  }

  const onSubmit = async (data: RecognizeFormData) => {
    if (!id) return

    const submitData = new FormData()

    // Append simple fields
    submitData.append("maintitle", data.maintitle)
    submitData.append("highlightWord", data.highlightWord)
    submitData.append("subtitle", data.subtitle)
    submitData.append("title", data.title)
    submitData.append("description", data.description)
    submitData.append("button", data.button)
    submitData.append("buttonlink", data.buttonlink)
    submitData.append("otherrecognizetitle", data.otherrecognizetitle)

    // Append arrays with existing URLs + new uploads handled via preview
    data.logo.forEach((item, i) => {
      submitData.append(`logo[${i}].logo`, item.logo || imagesPreview.logo[i] || "")
    })

    data.cards.forEach((item, i) => {
      submitData.append(`cards[${i}].icon`, item.icon || imagesPreview.cards[i] || "")
      submitData.append(`cards[${i}].title`, item.title)
      submitData.append(`cards[${i}].description`, item.description)
      submitData.append(`cards[${i}].bgcolor`, item.bgcolor)
    })

    data.companylogos.forEach((item, i) => {
      submitData.append(`companylogos[${i}].logo`, item.logo || imagesPreview.companylogos[i] || "")
    })

    // Images
    submitData.append("certificate", imagesPreview.certificate)
    submitData.append("bgimage", imagesPreview.bgimage)

    try {
      setLoading(true)
      await axios.patch(`/api/firstpage/recognised/${id}`, submitData, {
        headers: { "Content-Type": "multipart/form-data" }
      })

      toast.success("Recognize updated successfully ✅")
      router.push("/admin/firstPage/recognised")
    } catch (err: any) {
      toast.error(err.response?.data?.error || "Update failed ❌")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="p-6 max-w-7xl mx-auto">
      {/* Back Button */}
      <div className="mb-6">
        <Button variant="outline" asChild>
          <Link href="/admin/firstPage/recognised">
            ← Back to List
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Update Recognize Section</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            
            {/* Basic Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label htmlFor="maintitle">Main Title</Label>
                <Input id="maintitle" {...register("maintitle", { required: true })} />
              </div>
              <div>
                <Label htmlFor="highlightWord">Highlight Word</Label>
                <Input id="highlightWord" {...register("highlightWord")} />
              </div>
              <div>
                <Label htmlFor="subtitle">Subtitle</Label>
                <Input id="subtitle" {...register("subtitle")} />
              </div>
              <div>
                <Label htmlFor="title">Title</Label>
                <Input id="title" {...register("title")} />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" {...register("description")} rows={4} />
              </div>
              <div>
                <Label htmlFor="button">Button Text</Label>
                <Input id="button" {...register("button")} />
              </div>
              <div>
                <Label htmlFor="buttonlink">Button Link</Label>
                <Input id="buttonlink" {...register("buttonlink")} />
              </div>
              <div>
                <Label htmlFor="otherrecognizetitle">Other Recognition Title</Label>
                <Input id="otherrecognizetitle" {...register("otherrecognizetitle")} />
              </div>
            </div>

            {/* Logo Section */}
            <Card>
              <CardHeader>
                <CardTitle>Logos <Button type="button" variant="outline" size="sm" onClick={() => logoFields.append({ logo: "" })}><Plus className="h-4 w-4" /></Button></CardTitle>
              </CardHeader>
              <CardContent>
                {logoFields.fields.map((field, index) => (
                  <div key={field.id} className="flex gap-4 items-end mb-4 p-4 border rounded-lg">
                    <Input type="file" onChange={(e) => handleFileChange(e, "logo", index)} accept="image/*" className="flex-1" />
                    {imagesPreview.logo[index] && (
                      <Image src={imagesPreview.logo[index]} alt="preview" width={80} height={80} className="rounded object-cover" />
                    )}
                    <Button type="button" variant="destructive" size="sm" onClick={() => logoFields.remove(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Cards Section */}
            <Card>
              <CardHeader>
                <CardTitle>Cards <Button type="button" variant="outline" size="sm" onClick={() => cardsFields.append({ icon: "", title: "", description: "", bgcolor: "" })}><Plus className="h-4 w-4" /></Button></CardTitle>
              </CardHeader>
              <CardContent>
                {cardsFields.fields.map((field, index) => (
                  <div key={field.id} className="p-4 border rounded-lg mb-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                      <Input type="file" onChange={(e) => handleFileChange(e, "cards", index)} accept="image/*" />
                      {imagesPreview.cards[index] && (
                        <Image src={imagesPreview.cards[index]} alt="preview" width={80} height={80} className="rounded object-cover" />
                      )}
                      <Input placeholder="Title" {...register(`cards.${index}.title` as const)} />
                      <Input placeholder="Description" {...register(`cards.${index}.description` as const)} />
                      <Input type="color" {...register(`cards.${index}.bgcolor` as const)} />
                    </div>
                    <Button type="button" variant="destructive" size="sm" onClick={() => cardsFields.remove(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Company Logos */}
            <Card>
              <CardHeader>
                <CardTitle>Company Logos <Button type="button" variant="outline" size="sm" onClick={() => companylogoFields.append({ logo: "" })}><Plus className="h-4 w-4" /></Button></CardTitle>
              </CardHeader>
              <CardContent>
                {companylogoFields.fields.map((field, index) => (
                  <div key={field.id} className="flex gap-4 items-end mb-4 p-4 border rounded-lg">
              <Input type="file" onChange={(e) => handleFileChange(e, "companylogos", index)} accept="image/*" className="flex-1" />
                    {imagesPreview.companylogos[index] && (
                      <Image src={imagesPreview.companylogos[index]} alt="preview" width={80} height={80} className="rounded object-cover" />
                    )}
                    <Button type="button" variant="destructive" size="sm" onClick={() => companylogoFields.remove(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Single Images */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <Label>Certificate</Label>
                <Input type="file" onChange={(e) => handleFileChange(e, "certificate")} accept="image/*" />
                {imagesPreview.certificate && (
                  <Image src={imagesPreview.certificate} alt="certificate" width={200} height={150} className="mt-2 rounded object-cover" />
                )}
              </div>
              <div>
                <Label>Background Image</Label>
                <Input type="file" onChange={(e) => handleFileChange(e, "bgimage")} accept="image/*" />
                {imagesPreview.bgimage && (
                  <Image src={imagesPreview.bgimage} alt="bg" width={200} height={150} className="mt-2 rounded object-cover" />
                )}
              </div>
            </div>

            {/* Submit */}
            <Button type="submit" className="w-full" disabled={loading || uploading}>
              {loading ? (
                <>
                  <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Recognize"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </section>
  )
}


