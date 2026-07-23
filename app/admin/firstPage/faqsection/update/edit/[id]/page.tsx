"use client"

import React, { useEffect, useState } from "react"
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import axios from "axios"
import Link from "next/link"
import { Save, Trash } from "lucide-react"
import { useParams } from "next/navigation"
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

export default function Page() {
  const router = useRouter();
  const [courseTitle, setCourseTitle] = useState("")
  const [faqs, setFaqs] = useState([{ question: "", answer: "" }])
  const [slug, setSlug] = useState("")
  const [loading, setLoading] = useState(false)
  const params = useParams();
  const id = params.id as string

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const loadFaq = async () => {
    try {
      const res = await axios.get(`${api}/api/faqrecord/${id}`);
      const faqData = res.data?.data;
      if (!faqData) {
        console.error('FAQ record not found:', res.data);
        return;
      }

      setSlug(faqData.slug || "")
      setCourseTitle(faqData.courseTitle || "")
      setFaqs(faqData.faqs || [])
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadFaq();
  }, [id])

  // Add new FAQ row
  const addFaq = () => {
    setFaqs([...faqs, { question: "", answer: "" }])
  }

  // Remove a FAQ row
  const removeFaq = (index: number) => {
    const updated = faqs.filter((_, i) => i !== index)
    setFaqs(updated)
  }

  // Handle change in FAQ
  const handleFaqChange = (index: number, field: "question" | "answer", value: string) => {
    const updated = [...faqs]
    updated[index][field] = value
    setFaqs(updated)
  }

  // Submit form

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const response = await axios.patch(`${api}/api/faqrecord/${id}`, {
        slug,
        courseTitle,
        faqs,
      })
      setCourseTitle("")
      setSlug("")
      setFaqs([{ question: "", answer: "" }])
       router.back(); 
      toast.success(response.data.message || "FAQ updated successfully ✅")
    } catch (err) {
      console.error("Error updating FAQ:", err)
      toast.error("Something went wrong ❌")
    } finally {
      setLoading(false)
    }
  }


  return (
    <section className="w-full max-w-full mx-auto p-4">
      <header >
        <Card className="w-full rounded-md mb-3">
          <CardHeader className=' flex items-center justify-between'>
            <section>
              <Button>
                <Link href='/faqsection'>See All FAQs</Link>
              </Button>
            </section>
          </CardHeader>
        </Card>
      </header>
      <Card className="rounded-2xl shadow-md">
        <CardHeader>
          <h2 className="text-xl font-semibold">Create Course FAQ</h2>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {/* Select Course */}
            <div className="space-y-2">
              <Label htmlFor="courseTitle">Select Course</Label>
              <Select
                value={slug}
                onValueChange={(value) => {
                  setSlug(value)
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a course" />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    <SelectLabel>Courses</SelectLabel>
                    <SelectItem value="mern">Mern</SelectItem>
                    <SelectItem value="java">Java</SelectItem>
                    <SelectItem value="python">Python</SelectItem>
                  </SelectGroup>
                </SelectContent>
              </Select>
              {slug && (
                <p className="mt-2 text-sm text-muted-foreground">
                  Selected course: <span className="font-medium">{slug}</span>
                </p>
              )}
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
                  className="grid grid-cols-1 md:grid-cols-1 gap-3 border p-3 rounded-lg"
                >
                  <div className="space-y-2">
                    <Label htmlFor={`question-${index}`}>Question</Label>
                    <Input
                      id={`question-${index}`}
                      placeholder="Enter question"
                      value={faq.question}
                      onChange={(e) => handleFaqChange(index, "question", e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor={`answer-${index}`}>Answer</Label>
                    <Textarea
                      id={`answer-${index}`}
                      placeholder="Enter answer"
                      value={faq.answer}
                      onChange={(e) => handleFaqChange(index, "answer", e.target.value)}
                      required
                    />
                  </div>
                  {faqs.length > 1 && (
                    <Button
                      type="button"
                      variant="destructive"
                      className="w-fit"
                      onClick={() => removeFaq(index)}
                    >
                    <Trash/>  Remove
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
              <Save />  {loading ? "Updating..." : "Update Save FAQ"}
            </Button>
          </CardFooter>
        </form>
      </Card>
    </section>
  )
}

