// app/admin/homepage/orbit/OrbitGalleryClient.tsx
"use client";

import CircularGallery from "@/components/CircularGallery";

interface Props {
  items: { image: string; text: string }[];
  bend?: number;
  borderRadius?: number;
  scrollEase?: number;
}

export default function OrbitGalleryClient({
  items,
  bend = 3,
  borderRadius = 0.05,
  scrollEase = 0.1,
}: Props) {
  return (
    <CircularGallery
      items={items}
      bend={bend}
      borderRadius={borderRadius}
      scrollEase={scrollEase}
    />
  );
}
