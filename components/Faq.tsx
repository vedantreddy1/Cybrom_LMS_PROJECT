"use client"

import React, { useEffect, useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import axios from "axios"
import { Skeleton } from "@/components/ui/skeleton"

type FaqItem = {
  question: string
  answer: string
}

type FaqType = {
  _id: string
  courseTitle: string
  slug: string
  faqs: FaqItem[]
}

interface FaqRecordProps {
  slug: string
}

export default function Faq({ slug }: FaqRecordProps) {
  const [faqdata, setFaqdata] = useState<FaqType[]>([])
  const [loading, setLoading] = useState(true)

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const loadData = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`${api}/api/faqrecord`)
      const allFaqs: FaqType[] = response?.data?.data || []
      const filteredFaqs = allFaqs.filter((faq) => faq.slug === slug)
      setFaqdata(filteredFaqs)
    } catch (error) {
      setFaqdata([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [slug])

  if (loading) {
    return (
      <div className="p-6 sm:px-6 md:px-10 lg:px-16">
        <h2 className="text-3xl font-bold mb-2 text-center">
          Frequently Asked <span className="text-yellow-500">questions</span>
        </h2>
        <p className="text-muted-foreground text-center mb-8">
          Find answers to common questions about our courses and programs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
          <div className="flex flex-col gap-3">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-10 w-full rounded-md" />
            ))}
          </div>

          <div className="col-span-3 space-y-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="border rounded-md p-4 space-y-2">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (!faqdata.length) {
    return null;
  }

  return (
    <div className="p-6 sm:px-6 md:px-10 lg:px-16">
      <h2 className="text-3xl font-bold mb-2 text-center">
        Frequently Asked <span className="text-yellow-500">questions</span>
      </h2>
      <p className="text-muted-foreground text-center mb-8">
        Find answers to common questions about our courses and programs.
      </p>

      <Tabs
        defaultValue={faqdata[0]?._id}
        className="grid grid-cols-1 md:grid-cols-4 gap-6 md:gap-9"
      >
        {/* Sidebar Tabs */}
        <TabsList
          className="grid grid-cols-1 md:flex md:flex-col gap-2 md:col-span-1 p-0 w-full md:w-auto text-base h-fit bg-transparent"
        >
          {faqdata.map((course) => (
            <TabsTrigger
              key={course._id}
              value={course._id}
              className="w-full justify-start border-accent rounded-sm shadow-md p-2 mb-2
              whitespace-normal break-words text-left
              data-[state=active]:border-yellow-500
              data-[state=active]:text-yellow-600"
            >
              {course.courseTitle}
            </TabsTrigger>
          ))}
        </TabsList>

        {/* Right Side FAQ with Accordion */}
        <div className="md:col-span-3 mt-6 md:mt-0">
          {faqdata.map((course) => (
            <TabsContent key={course._id} value={course._id}>
              <Accordion
                type="single"
                collapsible
                defaultValue={`q-${course._id}-0`}
                className="w-full space-y-2"
              >
                {course.faqs.map((faq, idx) => (
                  <AccordionItem
                    key={idx}
                    value={`q-${course._id}-${idx}`}
                    className="border rounded-md border-none"
                  >
                    <AccordionTrigger className="font-bold px-4 bg-background">
                      Q{idx + 1}: {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="px-4 pb-4 text-muted-foreground">
                      A: {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </TabsContent>
          ))}
        </div>
      </Tabs>
    </div>
  )
}
