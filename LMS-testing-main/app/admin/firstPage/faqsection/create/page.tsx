"use client"

import React, { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import axios from "axios"
import Link from "next/link"
import { Save, Trash } from "lucide-react"
import { toast } from "sonner"
import * as XLSX from "xlsx"
import DownloadCSVButton from "../components/csvfilecreator/page"
import { useRouter } from "next/navigation"

import { fetchPrograms } from "@/app/admin/programs/components/actions"
import DynamicProgramSelector from "@/components/DynamicProgramSelector"

// ---------- Types ----------
type Faq = {
  question: string
  answer: string
}

type FormValues = {
  page: string
  program: string
  subprogram: string
  type: string
  shortterm: string
}

const FaqForm = () => {
  const router = useRouter()
  const [courseTitle, setCourseTitle] = useState("")
  const [faqs, setFaqs] = useState<Faq[]>([{ question: "", answer: "" }])
  const [loading, setLoading] = useState(false)
  const [programs, setPrograms] = useState<any[]>([])

  const { control, handleSubmit, reset, watch } = useForm<FormValues>({
    defaultValues: {
      page: "",
      program: "",
      subprogram: "",
      type: "",
      shortterm: "",
    },
  })

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  // Fetch programs on mount
  useEffect(() => {
    const loadPrograms = async () => {
      try {
        const data = await fetchPrograms()
        setPrograms(data)
      } catch (err) {
        console.error("Error fetching programs:", err)
        toast.error("Failed to load programs ❌")
      }
    }
    loadPrograms()
  }, [])

  // Add new FAQ row
  const addFaq = () => setFaqs([...faqs, { question: "", answer: "" }])

  // Remove FAQ row
  const removeFaq = (index: number) =>
    setFaqs(faqs.filter((_, i) => i !== index))

  // Handle FAQ change
  const handleFaqChange = (
    index: number,
    field: "question" | "answer",
    value: string
  ) => {
    const updated = [...faqs]
    updated[index][field] = value
    setFaqs(updated)
  }

  // Handle File Upload (CSV / Excel)
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const data = event.target?.result
      const workbook = XLSX.read(data, { type: "binary" })
      const sheetName = workbook.SheetNames[0]
      const sheet = workbook.Sheets[sheetName]
      const parsedData: any[] = XLSX.utils.sheet_to_json(sheet, { defval: "" })

      if (parsedData.length === 0) {
        toast.error("No data found in file ❌")
        return
      }

      // If courseTitle exists in first row
      if (parsedData[0].courseTitle) {
        setCourseTitle(parsedData[0].courseTitle)
      }

      // Extract FAQs
      const importedFaqs = parsedData
        .map((row) => ({
          question: row.question || "",
          answer: row.answer || "",
        }))
        .filter((faq) => faq.question && faq.answer)

      if (importedFaqs.length > 0) {
        setFaqs(importedFaqs)
        toast.success("FAQs imported successfully ✅")
      } else {
        toast.error("No valid FAQ data found ❌")
      }
    }

    reader.readAsBinaryString(file)
  }

  // Submit form
  const onSubmit = async (data: FormValues) => {
    console.log(data)
    if (data.page !== "home" && !data.program && !data.shortterm) {
      toast.error("Please select a program or shortterm ❌")
      return
    }
    if (!courseTitle.trim()) {
      toast.error("Course title is required ❌")
      return
    }
    if (faqs.length === 0 || !faqs[0].question.trim()) {
      toast.error("Please add at least one FAQ ❌")
      return
    }

    setLoading(true)
    try {
      const response = await axios.post(`${api}/api/faqrecord`, {
        slug: data.program || data.shortterm, // pick program or shortterm
        courseTitle,
        faqs,
      })

      // Reset form
      reset()
      setCourseTitle("")
      setFaqs([{ question: "", answer: "" }])
      toast.success(response.data.message || "FAQ created successfully ✅")
      router.back()
    } catch (err) {
      console.error("Error creating FAQ:", err)
      toast.error("Something went wrong ❌")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="w-full max-w-full mx-auto p-4">
      {/* Upload / Actions */}
      <header>
        <Card className="w-full rounded-md mb-3">
          <CardHeader>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 w-full">
              {/* Upload Section */}
              <div>
                <Label htmlFor="faqFile" className=" pb-1">
                  Import Excel/CSV
                </Label>
                <Input
                  id="faqFile"
                  type="file"
                  accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                  onChange={handleFileUpload}
                />
              </div>

              {/* Right Actions */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <DownloadCSVButton />
                <Button asChild>
                  <Link href="/faqsection">See all FAQs</Link>
                </Button>
              </div>
            </div>
          </CardHeader>
        </Card>
      </header>

      {/* Main Form */}
      <Card className="rounded-2xl shadow-md">
        <CardHeader>
          <h2 className="text-xl font-semibold">Create Course FAQ</h2>
        </CardHeader>
        <form onSubmit={handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            {/* Program Selector */}
            <div className="space-y-2">
              <Label>Select Program / Page</Label>
              <DynamicProgramSelector control={control} programs={programs} />
            </div>

            {/* Course Title */}
            <div className="space-y-2">
              <Label htmlFor="courseTitle">Course Title</Label>
              <Input
                id="courseTitle"
                placeholder="Enter course title"
                value={courseTitle}
                onChange={(e) => setCourseTitle(e.target.value)}
                required
              />
            </div>

            {/* FAQ List */}
            <section className="space-y-4">
              <h3 className="text-lg font-medium">FAQs</h3>
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="grid grid-cols-1 gap-3 border p-3 rounded-lg"
                >
                  <div className="space-y-2">
                    <Label htmlFor={`question-${index}`}>Question</Label>
                    <Input
                      id={`question-${index}`}
                      placeholder="Enter question"
                      value={faq.question}
                      onChange={(e) =>
                        handleFaqChange(index, "question", e.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`answer-${index}`}>Answer</Label>
                    <Textarea
                      id={`answer-${index}`}
                      placeholder="Enter answer"
                      value={faq.answer}
                      onChange={(e) =>
                        handleFaqChange(index, "answer", e.target.value)
                      }
                      required
                    />
                  </div>
                  {faqs.length > 1 && (
                    <Button
                      type="button"
                      variant="destructive"
                      className="mt-2 w-fit"
                      onClick={() => removeFaq(index)}
                    >
                      <Trash /> Remove
                    </Button>
                  )}
                </div>
              ))}
              <Button type="button" onClick={addFaq}>
                + Add Another FAQ
              </Button>
            </section>
          </CardContent>

          <CardFooter className="flex justify-end">
            <Button type="submit" disabled={loading}>
              <Save className="h-4 w-4" />
              {loading ? "Creating..." : "Create Save FAQ"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </section>
  )
}

export default FaqForm
