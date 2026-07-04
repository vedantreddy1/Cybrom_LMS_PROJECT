"use client"

import { useForm, useFieldArray } from "react-hook-form"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { Plus, Trash2 } from "lucide-react"
import Image from "next/image"
import axios from "axios"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import Link from "next/link"
import DownloadCSVButton from "../components/csvfilecreator/page"
import Papa from "papaparse"
import * as XLSX from "xlsx"

type RecognizeFormData = {
    highlightWord?:string;
    maintitle?: string
    subtitle?: string
    logo: { logo?: FileList }[]
    title?: string
    description?: string
    button?: string
    buttonlink?: string
    certificate?: FileList
    // seal?: FileList
    bgimage?: FileList
    cards: { icon?: FileList; title?: string; description?: string, bgcolor?: string }[]
    otherrecognizetitle?: string
    companylogos: { logo?: FileList }[]
}

export default function RecognizeForm() {
    const { register, handleSubmit, control, setValue } = useForm<RecognizeFormData>({
        defaultValues: {
            highlightWord:"",
            maintitle: "",
            subtitle: "",
            logo: [{ logo: undefined }],
            title: "",
            description: "",
            button: "",
            buttonlink: "",
            certificate: undefined,
            // seal: undefined,
            bgimage: undefined,
            cards: [{ icon: undefined, title: "", description: "", bgcolor: '' }],
            otherrecognizetitle: "",
            companylogos: [{ logo: undefined }],
        },
    })

    // Local preview states
    const [logoPreviews, setLogoPreviews] = useState<string[]>([])
    const [cardPreviews, setCardPreviews] = useState<string[]>([])
    const [companyLogoPreviews, setCompanyLogoPreviews] = useState<string[]>([])
    const [certificatePreview, setCertificatePreview] = useState<string | null>(null)
    // const [sealPreview, setSealPreview] = useState<string | null>(null)
    const [bgImagePreview, setBgImagePreview] = useState<string | null>(null)

    // Field arrays
    const { fields: logoFields, append: addLogo, remove: removeLogo } = useFieldArray({
        control,
        name: "logo",
    })

    const { fields: cardFields, append: addCard, remove: removeCard } = useFieldArray({
        control,
        name: "cards",
    })

    const { fields: companyLogoFields, append: addCompanyLogo, remove: removeCompanyLogo } =
        useFieldArray({
            control,
            name: "companylogos",
        })

    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"
    const [loading, setLoading] = useState(false)
    const router = useRouter()
    const onSubmit = async (data: RecognizeFormData) => {
         const maintitle = data.maintitle?.trim() || "";
    const highlight = data.highlightWord?.trim() || "";

    if (highlight !== "" &&
        !maintitle.toLowerCase().includes(highlight.toLowerCase())) {
        toast.error("Highlight word must exist inside the Main Title");
        return; // ❌ stop form submit
    }
        const formData = new FormData()
        Object.entries(data).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                value.forEach((item, idx) => {
                    Object.entries(item).forEach(([subKey, subValue]) => {
                        if (subValue instanceof FileList && subValue.length > 0) {
                            formData.append(`${key}[${idx}].${subKey}`, subValue[0])
                        } else {
                            formData.append(`${key}[${idx}].${subKey}`, subValue as string)
                        }
                    })
                })
            } else if (value instanceof FileList && value.length > 0) {
                formData.append(key, value[0])
            } else if (value) {
                formData.append(key, value as string)
            }
        })

  
        try {
            setLoading(true)
            const response = await axios.post(`${api}/api/firstpage/recognised`, formData,
                { headers: { "Content-Type": "multipart/form-data" }, }
            )
            toast.success(response.data.message || "recognised section created successfully")

            router.push("/admin/firstPage/recognised")
        } catch (error: any) {
        
        }
        setLoading(false)
    }

    // File change handler for preview
    const handleFileChange = (
        e: React.ChangeEvent<HTMLInputElement>,
        type: "logo" | "cards" | "companylogos" | "certificate"  | "bgimage",
        index?: number
    ) => {
        const file = e.target.files?.[0]
        if (!file) return
        const url = URL.createObjectURL(file)

        if (type === "logo" && index !== undefined) {
            const updated = [...logoPreviews]
            updated[index] = url
            setLogoPreviews(updated)
        }
        if (type === "cards" && index !== undefined) {
            const updated = [...cardPreviews]
            updated[index] = url
            setCardPreviews(updated)
        }
        if (type === "companylogos" && index !== undefined) {
            const updated = [...companyLogoPreviews]
            updated[index] = url
            setCompanyLogoPreviews(updated)
        }
        if (type === "certificate") setCertificatePreview(url)
        // if (type === "seal") setSealPreview(url)
        if (type === "bgimage") setBgImagePreview(url)
    }

    // import csv and excel data
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return

        const reader = new FileReader()

        if (file.name.endsWith(".csv")) {
            // --- Handle CSV ---
            reader.onload = async ({ target }) => {
                const csv = Papa.parse(target?.result as string, { header: true })
                if (csv.data && Array.isArray(csv.data)) {
                    const row = csv.data[0] as any // only first row for form
                    fillForm(row)
                }
            }
            reader.readAsText(file)
        } else if (
            file.name.endsWith(".xlsx") ||
            file.name.endsWith(".xls")
        ) {
            // --- Handle Excel ---
            reader.onload = ({ target }) => {
                const workbook = XLSX.read(target?.result, { type: "binary" })
                const sheetName = workbook.SheetNames[0]
                const sheet = workbook.Sheets[sheetName]
                const json = XLSX.utils.sheet_to_json(sheet)
                if (json.length > 0) {
                    const row = json[0] as any
                    fillForm(row)
                }
            }
            reader.readAsBinaryString(file)
        } else {
            toast.error("Unsupported file type")
        }
    }

    // helper to map row values into form fields
    const fillForm = (row: any) => {
        // simple fields  highlightWord?:string;
setValue("highlightWord", row.highlightWord || "")
        setValue("maintitle", row.maintitle || "")
        setValue("subtitle", row.subtitle || "")
        setValue("title", row.title || "")
        setValue("description", row.description || "")
        setValue("button", row.button || "")
        setValue("buttonlink", row.buttonlink || "")
        setValue("certificate", row.certificate || "")
        // setValue("seal", row.seal || "")
        setValue("bgimage", row.bgimage || "")
        setValue("otherrecognizetitle", row.otherrecognizetitle || "")

        // nested arrays

        // --- Logos ---
        if (row.logos) {
            // CSV/Excel: "logo1.png,logo2.png"
            const logos = row.logos.split(",").map((logo: string) => ({ logo: logo.trim() }))
            setValue("logo", logos)
        }

        // --- Cards ---
        // --- Cards ---
        if (row.cards) {
            const cards = row.cards.split("|").map((c: string) => {
                const [icon, title, description, bgcolor] = c.split(",")
                return {
                    icon: icon?.trim() || "",
                    title: title?.trim() || "",
                    description: description?.trim() || "",
                    bgcolor: bgcolor?.trim() || "",
                }
            })
            setValue("cards", cards)
        }

        // --- Company Logos ---
        if (row.companylogos) {
            // CSV/Excel: "company1.png,company2.png"
            const companies = row.companylogos.split(",").map((logo: string) => ({ logo: logo.trim() }))
            setValue("companylogos", companies)
        }

        toast.success("✅ Form populated successfully from file")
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
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <Card>
                    <CardHeader>
                        <h2 className="text-2xl font-semibold">Recognize Form</h2>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Basic fields */}
                        <div>
                            <Label className="pb-1">Main Title</Label>
                            <Input {...register("maintitle")} placeholder="Main Title" />
                        </div>
                         <div>
                            <Label className="pb-1">highlightWord</Label>
                            <Input {...register("highlightWord")} placeholder="highlight Word" />
                        </div>

                        <div>
                            <Label className="pb-1">Subtitle</Label>
                            <Input {...register("subtitle")} placeholder="Subtitle" />
                        </div>

                        <div>
                            <Label className="pb-1">Title</Label>
                            <Input {...register("title")} placeholder="Title" />
                        </div>

                        <div>
                            <Label className="pb-1">Description</Label>
                            <Textarea {...register("description")} placeholder="Description" />
                        </div>

                        <div>
                            <Label className="pb-1">Button Text</Label>
                            <Input {...register("button")} placeholder="Button" />
                        </div>

                        <div>
                            <Label className="pb-1">Button Link</Label>
                            <Input {...register("buttonlink")} placeholder="Button Link" />
                        </div>

                        {/* Certificate Upload */}
                        <div>
                            <Label className="pb-1">Certificate</Label>
                            <Input
                                type="file"
                                accept="image/*"
                                {...register("certificate")}
                                onChange={(e) => handleFileChange(e, "certificate")}
                            />
                            {certificatePreview && (
                                <Image src={certificatePreview} alt="certificate preview" width={100} height={100} />
                            )}
                        </div>

                        {/* Seal Upload */}
                        {/* <div>
                            <Label className="pb-1">Seal</Label>
                            <Input
                                type="file"
                                accept="image/*"
                                {...register("seal")}
                                onChange={(e) => handleFileChange(e, "seal")}
                            />
                            {sealPreview && (
                                <Image src={sealPreview} alt="seal preview" width={100} height={100} />
                            )}
                        </div> */}

                        {/* Background Image Upload */}
                        <div>
                            <Label className="pb-1 ">Background Image</Label>
                            <Input
                                type="file"
                                accept="image/*"
                                {...register("bgimage")}
                                onChange={(e) => handleFileChange(e, "bgimage")}
                            />
                            {bgImagePreview && (
                                <Image src={bgImagePreview} alt="bg preview" width={100} height={100} />
                            )}
                        </div>

                        <div>
                            <Label className="pb-1">Other Recognize Title</Label>
                            <Input {...register("otherrecognizetitle")} placeholder="Other Recognize Title" />
                        </div>

                        {/* Dynamic Array: Logos */}
                        <div className="space-y-2">
                            <Label className="pb-1 text-2xl">Logos</Label>
                            {logoFields.map((field, index) => (
                                <div key={field.id} className="flex items-center gap-2">
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        {...register(`logo.${index}.logo` as const)}
                                        onChange={(e) => handleFileChange(e, "logo", index)}
                                    />
                                    {logoPreviews[index] && (
                                        <Image
                                            src={logoPreviews[index]}
                                            alt="preview"
                                            width={50}
                                            height={50}
                                            className="rounded-md border"
                                        />
                                    )}
                                    <Button
                                        type="button"
                                        variant="destructive"
                                        onClick={() => removeLogo(index)}
                                    >
                                        <Trash2 className="w-4 h-4" />Remove
                                    </Button>
                                </div>
                            ))}
                            <Button type="button" onClick={() => addLogo({ logo: undefined })}>
                                <Plus className="w-4 h-4 mr-2" /> Add Logo
                            </Button>
                        </div>

                        {/* Dynamic Array: Cards */}
                        <div className="space-y-2">
                            <Label className="pb-1 text-2xl">Cards</Label>
                            {cardFields.map((field, index) => (
                                <div key={field.id} className="grid grid-cols-3 gap-2 items-center">
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        {...register(`cards.${index}.icon` as const)}
                                        onChange={(e) => handleFileChange(e, "cards", index)}
                                    />
                                    {cardPreviews[index] && (
                                        <Image
                                            src={cardPreviews[index]}
                                            alt="preview"
                                            width={50}
                                            height={50}
                                            className="rounded-md border"
                                        />
                                    )}
                                    <Input {...register(`cards.${index}.title` as const)} placeholder="Title" />
                                    <Input {...register(`cards.${index}.description` as const)} placeholder="Description" />
                                    <Input type="color" {...register(`cards.${index}.bgcolor` as const)} placeholder="Background-Color" className="w-50" />
                                    <Button
                                        type="button"
                                        variant="destructive"
                                        className="w-fit"
                                        onClick={() => removeCard(index)}
                                    >
                                        <Trash2 className="w-4 h-4" /> Remove
                                    </Button>
                                </div>
                            ))}
                            <Button
                                type="button"
                                className="w-fit"
                                onClick={() => addCard({ icon: undefined, title: "", description: "" })}
                            >
                                <Plus className="w-4 h-4 mr-2" /> Add Card
                            </Button>
                        </div>

                        {/* Dynamic Array: Company Logos */}
                        <div className="space-y-2 mt-10">
                            <Label className="pb-1">Company Logos</Label>
                            {companyLogoFields.map((field, index) => (
                                <div key={field.id} className="flex items-center gap-2">
                                    <Input
                                        type="file"
                                        accept="image/*"
                                        {...register(`companylogos.${index}.logo` as const)}
                                        onChange={(e) => handleFileChange(e, "companylogos", index)}
                                    />
                                    {companyLogoPreviews[index] && (
                                        <Image
                                            src={companyLogoPreviews[index]}
                                            alt="preview"
                                            width={50}
                                            height={50}
                                            className="rounded-md border"
                                        />
                                    )}
                                    <Button
                                        type="button"
                                        variant="destructive"
                                        size="icon"
                                        onClick={() => removeCompanyLogo(index)}
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            ))}
                            <Button
                                type="button"
                                onClick={() => addCompanyLogo({ logo: undefined })}
                            >
                                <Plus className="w-4 h-4 mr-2" /> Add Company Logo
                            </Button>
                        </div>

                        <Button type="submit" className="w-full" >
                            {loading ? 'Submitting ...' : '✅ Submit Data'}
                        </Button>
                    </CardContent>
                </Card>
            </form>
        </section>
    )
}
