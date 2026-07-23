'use client'

import { Button } from '@/components/ui/button'
import { ArrowDownToLine } from 'lucide-react'
import React from 'react'

// 🧪 Sample Recognize data
const sampleRecognize = [
  {
    maintitle: 'Full-Stack Program',
    subtitle: 'MERN Stack Training',
    logo: [{ logo: 'https://res.cloudinary.com/demo/image/upload/webdev-logo.png' },
      { logo: 'https://res.cloudinary.com/demo/image/upload/webdev-logo.png' },
      { logo: 'https://res.cloudinary.com/demo/image/upload/webdev-logo.png' }
    ],
    title: 'MERN Stack Developer Certification',
    description:
      'Awarded for successful completion of the Full-Stack MERN Developer Program.',
    button: 'View Certificate',
    buttonlink: 'https://example.com/certificate/mern-stack',
    certificate: 'https://res.cloudinary.com/demo/image/upload/certificates/mern-stack-cert.pdf',
    seal: 'https://res.cloudinary.com/demo/image/upload/seals/seal1.svg',
    bgimage: 'https://res.cloudinary.com/demo/image/upload/bg/bg1.png',
    cards: [
      {
        icon: 'https://res.cloudinary.com/demo/image/upload/icons/card1.svg',
        title: 'Full-Stack Development',
        description: 'Hands-on projects using MERN stack.',
      },
      {
        icon: 'https://res.cloudinary.com/demo/image/upload/icons/card2.svg',
        title: 'Team Collaboration',
        description: 'Work in agile teams on real-world projects.',
      },
    ],
    otherrecognizetitle: 'Our Alumni Work At',
    companylogos: [
      { logo: 'https://res.cloudinary.com/demo/image/upload/companylogos/logo1.png' },
      { logo: 'https://res.cloudinary.com/demo/image/upload/companylogos/logo2.png' },
    ],
  },
]

// Convert to CSV
const convertToCSV = (data: any[]) => {
  const header = [
    'maintitle',
    'subtitle',
    'logo',
    'title',
    'description',
    'button',
    'buttonlink',
    'certificate',
    'seal',
    'bgimage',
    'cards', // JSON stringified
    'otherrecognizetitle',
    'companylogos', // JSON stringified
  ]

  const rows: string[] = []

  data.forEach((item) => {
    rows.push([
      `"${item.maintitle}"`,
      `"${item.subtitle}"`,
      `"${JSON.stringify(item.logo)}"`,
      `"${item.title}"`,
      `"${item.description}"`,
      `"${item.button}"`,
      `"${item.buttonlink}"`,
      `"${item.certificate}"`,
      `"${item.seal}"`,
      `"${item.bgimage}"`,
      `"${JSON.stringify(item.cards)}"`,
      `"${item.otherrecognizetitle}"`,
      `"${JSON.stringify(item.companylogos)}"`,
    ].join(','))
  })

  return [header.join(','), ...rows].join('\n')
}

export default function DownloadCSVButton() {
  const handleDownload = () => {
    const csv = convertToCSV(sampleRecognize)
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)

    const link = document.createElement('a')
    link.href = url
    link.setAttribute('download', 'recognize_sample.csv')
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
