'use client'

import { Button } from '@/components/ui/button'
import { ArrowDownToLine } from 'lucide-react'
import React from 'react'

// Sample data with slug as select static values
const sampleData = [
  {
    slug: "java", // <- static value
    title1: "Top Hiring Companies in 2025",
    title2: "Driving Career Growth in Tech & Business",
    title: "Full Stack Developer",
    description: "Expertise in frontend and backend technologies",
    placementpartnertitle: "Top Tech Companies",
    annualSalaries: [
      {
        averageLPA: 8.5,
        logo: "tcs-logo.png",
        description: "Average package for software engineers",
        bgcolor: "#FFD700"
      },
      {
        averageLPA: 12.0,
        logo: "microsoft-logo.png",
        description: "Average package for data scientists",
        bgcolor: "#4CAF50"
      }
    ],
    inDemandRoles: [
      {
        logo: "fullstack-logo.png",
        bgcolor: "#FF5733",
        progressTitle: "High Demand",
        progress: 90
      },
      {
        logo: "data-analyst-logo.png",
        bgcolor: "#3498DB",
        progressTitle: "Trending",
        progress: 75
      }
    ],
    placementPartners: [
      { name: "TCS", logo: "tcs-logo.png" },
      { name: "Accenture", logo: "accenture-logo.png" },
      { name: "Microsoft", logo: "microsoft-logo.png" }
    ]
  }
]

// Convert data to CSV
const convertToCSV = (data: any[]) => {
  const header = [
    "slug",
    "title1",
    "title2",
    "title",
    "description",
    "placementpartnertitle",
    "salary_averageLPA",
    "salary_description",
    "salary_bgcolor",
    "salary_logo",
    "role_bgcolor",
    "role_progressTitle",
    "role_progress",
    "role_logo",
    "partner_name",
    "partner_logo"
  ]
  const rows: string[] = []

  data.forEach(company => {
    const maxLen = Math.max(
      company.annualSalaries?.length || 0,
      company.inDemandRoles?.length || 0,
      company.placementPartners?.length || 0
    )

    for (let i = 0; i < maxLen; i++) {
      const salary = company.annualSalaries?.[i] || {}
      const role = company.inDemandRoles?.[i] || {}
      const partner = company.placementPartners?.[i] || {}

      rows.push([
        `"${company.slug || ""}"`,
        `"${company.title1 || ""}"`,
        `"${company.title2 || ""}"`,
        `"${company.title || ""}"`,
        `"${company.description || ""}"`,
        `"${company.placementpartnertitle || ""}"`,
        `"${salary.averageLPA || ""}"`,
        `"${salary.description || ""}"`,
        `"${salary.bgcolor || ""}"`,
        `"${salary.logo || ""}"`,
        `"${role.bgcolor || ""}"`,
        `"${role.progressTitle || ""}"`,
        `"${role.progress || ""}"`,
        `"${role.logo || ""}"`,
        `"${partner.name || ""}"`,
        `"${partner.logo || ""}"`
      ].join(","))
    }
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
    link.setAttribute("download", "hiring_companies_sample.csv")
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <Button onClick={handleDownload} >
      <ArrowDownToLine className="mr-2" /> Download Sample CSV
    </Button>
  )
}
