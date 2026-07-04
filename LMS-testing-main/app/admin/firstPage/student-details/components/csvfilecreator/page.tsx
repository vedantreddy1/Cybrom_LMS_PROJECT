'use client';

import { Button } from '@/components/ui/button';
import { ArrowDownToLine } from 'lucide-react';
import React from 'react';

const data = [
  {
    studentname: 'ankit',
    collegename: 'BU',
    passoutyear: '2019',
    coursefromcollege: 'BSC',
    coursefromcybrom: 'Full Stack Dev',
    reviews: 'Good',
    ratings: '5',
    placedat: 'Mahindra Tech',
    placedyear: '2024',
    companylogo: 'choose your own photo',
    studentimage: 'choose your own photo',
    designation : "Software Developer"
  },
  {
    studentname: 'ashu',
    collegename: 'Amity Murphy',
    passoutyear: '2019',
    coursefromcollege: 'MBA',
    coursefromcybrom: 'Data analyst',
    reviews: 'Awesome',
    ratings: '5',
    placedat: 'Tata consultancy',
    placedyear: '2024',
    companylogo: 'choose your own photo',
    studentimage: 'choose your own photo',
    designation : "Software Developer"
  },
  {
    studentname: 'Arjun Verma',
    collegename: 'IIT Bombay',
    passoutyear: '2019',
    coursefromcollege: 'Mechanical Engineering',
    coursefromcybrom: 'Full Stack Web Development',
    reviews: 'Excellent training and placement support.',
    ratings: '4',
    placedat: 'Google',
    placedyear: '2020',
    companylogo: 'choose your own photo',
    studentimage: 'choose your own photo',
    designation : "Software Developer"
  }
];

const convertToCSV = (data: any[]) => {
  const header = Object.keys(data[0]).join(',');
  const rows = data.map(obj => Object.values(obj).map(v => `"${v}"`).join(','));
  return [header, ...rows].join('\n');
};

export default function DownloadCSVButton() {
  const handleDownload = () => {
    const csv = convertToCSV(data);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'studentReviews.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Button
      onClick={handleDownload}
    >
     <ArrowDownToLine/> Download Sample
    </Button>
  );
}
