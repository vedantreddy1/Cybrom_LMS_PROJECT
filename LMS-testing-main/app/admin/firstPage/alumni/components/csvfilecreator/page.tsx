'use client';

import { Button } from '@/components/ui/button';
import { ArrowDownToLine } from 'lucide-react';
import React from 'react';

// 🧪 Sample data — meaningful and clear
const sampleData = [
  {
    slug: 'java',
    heading: 'Java Full Stack Alumni',
    companylogo: [
      { file: { name: 'google-logo.png' } },
      { file: { name: 'microsoft-logo.png' } },
    ],
    alumni: [
      {
        logo: { name: 'alumni-john.png' },
        title: 'John Doe - Software Engineer at Google',
        description: 'Graduated from our Java Full Stack program in 2022. Now working as an SDE at Google.',
      },
      {
        logo: { name: 'alumni-jane.png' },
        title: 'Jane Smith - Backend Developer at Microsoft',
        description: 'Completed backend specialization and joined Microsoft’s cloud team.',
      },
    ],
    buttontext: 'View More Alumni',
    buttonlink: '/alumni/java',
    image: { name: 'hero-banner-java.png' },
    bgimage: { name: 'background-java.png' },
  },
];

const convertToCSV = (data: any[]) => {
  const header = [
    'slug',
    'heading',
    'buttontext',
    'buttonlink',
    'image',
    'bgimage',
    'companylogo_count',
    'companylogo_files',
    'alumni_logo',
    'alumni_title',
    'alumni_description',
  ];

  const rows: string[] = [];

  data.forEach((entry) => {
    entry.alumni.forEach((alum: any) => {
      rows.push([
        `"${entry.slug}"`,
        `"${entry.heading}"`,
        `"${entry.buttontext}"`,
        `"${entry.buttonlink}"`,
        `"${entry.image?.name || ''}"`,
        `"${entry.bgimage?.name || ''}"`,
        `${entry.companylogo.length}`,
        `"${entry.companylogo.map((c: any) => c.file?.name).join(';')}"`,
        `"${alum.logo?.name || ''}"`,
        `"${alum.title}"`,
        `"${alum.description}"`,
      ].join(','));
    });
  });

  return [header.join(','), ...rows].join('\n');
};

export default function DownloadCSVButton() {
  const handleDownload = () => {
    const csv = convertToCSV(sampleData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'alumni_sample.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button onClick={handleDownload} variant="secondary">
      <ArrowDownToLine className="mr-2" /> Download Sample CSV
    </Button>
  );
}
