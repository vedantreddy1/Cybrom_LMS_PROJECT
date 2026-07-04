'use client'

import { Button } from '@/components/ui/button'
import { ArrowDownToLine } from 'lucide-react'
import React from 'react'

// 🧪 Sample Certificate data
const sampleCertificates = [
  {
    tabtitle: 'Web Development',
    logo: 'https://res.cloudinary.com/demo/image/upload/webdev-logo.png',
    subtitle: 'Full-Stack Training',
    title: 'MERN Stack Developer Certification',
    description:
      'Awarded for successful completion of the Full-Stack MERN Developer Program.',
    certificate:
      'https://res.cloudinary.com/demo/image/upload/certificates/mern-stack-cert.pdf',
  },
  {
    tabtitle: 'Data Science',
    logo: 'https://res.cloudinary.com/demo/image/upload/datasci-logo.png',
    subtitle: 'Machine Learning Specialization',
    title: 'Data Science Professional Certificate',
    description:
      'Awarded for completing Machine Learning and AI training with hands-on projects.',
    certificate:
      'https://res.cloudinary.com/demo/image/upload/certificates/data-science-cert.pdf',
  },
  {
    tabtitle: 'Cloud Computing',
    logo: 'https://res.cloudinary.com/demo/image/upload/cloud-logo.png',
    subtitle: 'AWS Cloud Training',
    title: 'AWS Certified Solutions Architect',
    description:
      'Recognized for proficiency in designing and deploying scalable cloud applications.',
    certificate:
      'https://res.cloudinary.com/demo/image/upload/certificates/aws-cert.pdf',
  },
]

// Convert to CSV
const convertToCSV = (data: any[]) => {
  const header = [
    'tabtitle',
    'logo',
    'subtitle',
    'title',
    'description',
    'certificate',
  ]

  const rows: string[] = []

  data.forEach((cert) => {
    rows.push([
      `"${cert.tabtitle}"`,
      `"${cert.logo}"`,
      `"${cert.subtitle}"`,
      `"${cert.title}"`,
      `"${cert.description}"`,
      `"${cert.certificate}"`,
    ].join(','))
  })

  return [header.join(','), ...rows].join('\n')
}

export default function DownloadCSVButton() {
  const handleDownload = () => {
    const csv = convertToCSV(sampleCertificates)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'certificate_sample.csv')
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
