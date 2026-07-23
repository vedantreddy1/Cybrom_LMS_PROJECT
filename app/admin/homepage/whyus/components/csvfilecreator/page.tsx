'use client';

import { Button } from '@/components/ui/button';
import { ArrowDownToLine } from 'lucide-react';
import React from 'react';

// 🧪 Sample data matching WhyUs schema
const sampleWhyUsData = [
  {
    title: "Why Choose Us?",
    description: "We provide high-quality training with expert instructors.",
    videourl: "https://example.com/video.mp4",
    whyusimg: "https://example.com/whyus.jpg",
    cards: [
      {
        logo: "https://example.com/logo1.png",
        description: "Top Industry Mentors",
      },
      {
        logo: "https://example.com/logo2.png",
        description: "Guaranteed Job Support",
      },
    ],
  },
  {
    title: "Our Unique Benefits",
    description: "Experience hands-on projects and real-world scenarios.",
    videourl: "https://example.com/video2.mp4",
    whyusimg: "https://example.com/whyus2.jpg",
    cards: [
      {
        logo: "https://example.com/logo3.png",
        description: "Flexible Learning Options",
      },
    ],
  },
];

const convertToCSV = (data: any[]) => {
  const header = [
    'title',
    'description',
    'videourl',
    'whyusimg',
    'card_count',
    'card_logos',
    'card_descriptions',
  ];

  const rows: string[] = [];

  data.forEach((entry) => {
    const cardLogos = entry.cards.map((c: any) => c.logo).join(';');
    const cardDescriptions = entry.cards.map((c: any) => c.description).join(';');

    rows.push([
      `"${entry.title}"`,
      `"${entry.description}"`,
      `"${entry.videourl}"`,
      `"${entry.whyusimg}"`,
      `${entry.cards.length}`,
      `"${cardLogos}"`,
      `"${cardDescriptions}"`,
    ].join(','));
  });

  return [header.join(','), ...rows].join('\n');
};

export default function DownloadCSVButton() {
  const handleDownload = () => {
    const csv = convertToCSV(sampleWhyUsData);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'whyus_sample.csv');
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
