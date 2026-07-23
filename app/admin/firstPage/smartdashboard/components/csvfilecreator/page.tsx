'use client';

import { Button } from '@/components/ui/button';
import { ArrowDownToLine } from 'lucide-react';
import React from 'react';

// 🧪 Sample SmartDashboard data
const sampleData = [
  {
    slug: 'dashboard-1',
    title: 'Smart Dashboard 1',
    description: 'This is a sample smart dashboard.',
    contents: [
      {
        title: 'Content A',
        description: 'Description for Content A',
        image: 'content-a.png',
      },
      {
        title: 'Content B',
        description: 'Description for Content B',
        image: 'content-b.png',
      },
    ],
  }
];

// Convert sampleData to CSV
const convertToCSV = (data: any[]) => {
  const header = [
    'slug',
    'title',
    'description',
    'contents_count',
    'content_title',
    'content_description',
    'content_image',
  ];

  const rows: string[] = [];

  data.forEach((dashboard) => {
    dashboard.contents.forEach((content: any) => {
      rows.push([
        `"${dashboard.slug}"`,
        `"${dashboard.title}"`,
        `"${dashboard.description}"`,
        `${dashboard.contents.length}`,
        `"${content.title}"`,
        `"${content.description}"`,
        `"${content.image}"`,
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
    link.setAttribute('download', 'smart_dashboard_sample.csv');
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
