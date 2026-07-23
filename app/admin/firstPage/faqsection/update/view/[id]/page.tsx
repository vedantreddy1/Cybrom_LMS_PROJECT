"use client"

import React, { useEffect, useState, useCallback, useMemo } from "react"
import { Card, CardHeader, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import axios from "axios"
import { useParams } from "next/navigation"
import Link from "next/link"
import { toast } from "sonner"


type Faq = {
  question: string
  answer: string
}

const FaqView = () => {
 
  const [courseTitle, setCourseTitle] = useState("")
  const [faqs, setFaqs] = useState<Faq[]>([])
  const [loading, setLoading] = useState(true)

  const params = useParams()
  const id = params.id as string
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"


  const loadFaq = useCallback(async () => {
    try {
      const res = await axios.get(`${api}/api/faqrecord/${id}`)
      const data = res.data?.data

      setCourseTitle(data?.courseTitle ?? "Untitled Course")
      setFaqs(Array.isArray(data?.faqs) ? data.faqs : [])
    } catch (err) {
     
    } finally {
      setLoading(false)
    }
  }, [api, id])

  useEffect(() => {
    loadFaq()
  }, [loadFaq])

  const renderedFaqs = useMemo(() => {
    return faqs.map((faq, i) => (
      <section
        key={i}
        className="border rounded-lg p-3 space-y-2 transition hover:shadow-sm"
      >
        <p className="font-medium">Q{i + 1}: {faq.question}</p>
        <p className="text-muted-foreground">Ans: {faq.answer}</p>
      </section>
    ))
  }, [faqs])

  return (
    <section className="w-full mx-auto p-4">
      {/* Header */}
      <Card className="rounded-md mb-4">
        <CardHeader className="flex items-center justify-between">
          <Button asChild>
            <Link href="/faqsection">← Back to FAQs</Link>
          </Button>
        </CardHeader>
      </Card>

      {/* FAQ List */}
      <Card className="rounded-2xl shadow-md">
        <CardHeader>
          <h2 className="text-xl font-semibold">
            {loading ? "Loading..." : courseTitle}
          </h2>
        </CardHeader>

        <CardContent className="space-y-4 p-4">
          <h3 className="text-lg font-medium">Frequently Asked Questions</h3>

          {loading ? (
            <div className="space-y-3">
              <div className="h-6 bg-muted rounded animate-pulse" />
              <div className="h-6 bg-muted rounded animate-pulse w-2/3" />
              <div className="h-6 bg-muted rounded animate-pulse w-1/2" />
            </div>
          ) : faqs.length > 0 ? (
            renderedFaqs
          ) : (
            <h1 className="text-muted-foreground italic">No FAQs available</h1>
          )}
        </CardContent>
      </Card>
    </section>
  )
}

export default FaqView
