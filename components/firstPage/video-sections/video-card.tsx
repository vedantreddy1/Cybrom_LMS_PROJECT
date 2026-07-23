"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface VideoCardProps {
  title: string;
  subTitle: string;
  videoUrl: string;
  label: string;
}

export function VideoCard({ title, subTitle, videoUrl, label }: VideoCardProps) {
  return (
    <Card className="w-full max-w-xl mx-auto shadow-lg rounded-2xl">
      <CardHeader>
        <CardTitle className="text-xl font-bold">{title}</CardTitle>
        <p className="text-gray-500">{subTitle}</p>
      </CardHeader>
      <CardContent>
        <div className="aspect-video w-full rounded-lg overflow-hidden">
          <iframe
            src={videoUrl.replace("youtu.be/", "www.youtube.com/embed/")}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
        <p className="mt-3 text-sm text-gray-600 font-medium">{label}</p>
      </CardContent>
    </Card>
  );
}
