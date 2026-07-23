'use client'

import { Button } from '@/components/ui/button'
import { ArrowDownToLine } from 'lucide-react'
import React from 'react'

const sampleData = [
  {
    slug: "python",
    courseTitle: "Full Stack Python Development",
    faqs: [
      {
        question: "What is the duration of the course?",
        answer:
          "The Full Stack Python Development course is a 6-month program, designed with a balanced mix of theory, hands-on projects, and assessments.",
      },
      {
        question: "Is placement assistance provided?",
        answer:
          "Yes, we offer dedicated placement support including resume building, mock interviews, and connections with hiring partners to help you secure job opportunities.",
      },
      {
        question: "What is the mode of learning?",
        answer:
          "The course is delivered online through live instructor-led sessions, with additional self-paced learning materials, assignments, and projects.",
      },
      {
        question: "Are class recordings available?",
        answer:
          "Yes, all sessions are recorded and uploaded to the learning portal, so students can review lessons anytime at their convenience.",
      },
      {
        question: "What are the prerequisites for this course?",
        answer:
          "No prior programming experience is mandatory. However, basic knowledge of programming concepts will be helpful. We start from fundamentals and progress to advanced topics.",
      },
    ],
  },
]

// ✅ Convert data to CSV with courseTitle, question, answer
const convertToCSV = (data: any[]) => {
  const header = ["courseTitle", "question", "answer"]
  const rows: string[] = []

  data.forEach(course => {
    course.faqs.forEach((faq: any) => {
      rows.push([
        `"${course.courseTitle}"`,
        `"${faq.question}"`,
        `"${faq.answer}"`
      ].join(","))
    })
  })

  return [header.join(","), ...rows].join("\n")
}

export default function DownloadCSVButton() {
  const handleDownload = () => {
    const csv = convertToCSV(sampleData)
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)

    const link = document.createElement("a")
    link.href = url
    link.setAttribute("download", "faq_sample.csv")
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <Button onClick={handleDownload} variant="secondary">
      <ArrowDownToLine className="mr-2" /> Download Sample CSV
    </Button>
  )
}
