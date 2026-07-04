'use client';

import { Button } from '@/components/ui/button';
import { ArrowDownToLine } from 'lucide-react';
import React from 'react';

const data = [
  {
    content: {
      title: 'Placed at Google',
      description: 'Student got selected as SDE',
    },
    testimonials: [
      {
        slug: 'mern',
        bgcolor: '#ffffff',
        branch: 'Delhi',
        storage: 'cloudinary',
        logo: 'file.png',
        image: 'profile.jpg',
      },
      {
        slug: 'java',
        bgcolor: '#ff0000',
        branch: 'Mumbai',
        storage: 'local',
        logo: '',
        image: '',
      },
    ],
  },
];

// ✅ Flatten nested data into CSV rows
const convertToCSV = (data: any[]) => {
  const rows: any[] = [];

  data.forEach((item) => {
    const { title, description } = item.content;
    item.testimonials.forEach((t: any) => {
      rows.push({
        title,
        description,
        slug: t.slug,
        bgcolor: t.bgcolor,
        branch: t.branch,
        storage: t.storage,
        logo: t.logo || '',
        image: t.image || '',
      });
    });
  });

  // headers
  const header = Object.keys(rows[0]).join(',');

  // rows
  const csvRows = rows.map((row) =>
    Object.values(row)
      .map((v) => `"${v}"`)
      .join(',')
  );

  return [header, ...csvRows].join('\n');
};

export default function DownloadCSVButton() {
  const handleDownload = () => {
    const csv = convertToCSV(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'testimonial.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button onClick={handleDownload} className="flex items-center gap-2">
      <ArrowDownToLine className="w-4 h-4" /> Download Sample
    </Button>
  );
}
