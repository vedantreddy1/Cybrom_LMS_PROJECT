"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"


export default function CourseBenefitViewPage() {
  const params = useParams();
  const router = useRouter();
  const cardId = params.id as string;

  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  useEffect(() => {
    if (!cardId) return;

    async function fetchCard() {
      try {
        const res = await axios.get(`${api}/api/thirdpage/coursebenefits/${cardId}`);
        setData(res.data?.cards);
      } catch (err) {
        console.error("Failed to fetch card:", err);
        setData(null);
      } finally {
        setLoading(false);
      }
    }

    fetchCard();
  }, [cardId]);

  if (loading) return <p className="p-6">Loading...</p>;
  if (!data) return <p className="p-6">Card not found</p>;

  return (
    <div className="max-w-full mx-auto p-3">
      <Card
        className="w-full max-w-sm shadow-md hover:shadow-lg transition rounded-2xl overflow-hidden"
        style={{ backgroundColor: data.bgcolor }}
      >
        <CardContent className="flex flex-col items-center text-center p-6 space-y-4">
          {/* Image */}
          <div className="relative w-62 h-62 rounded-md overflow-hidden flex items-center justify-center">
            <Image
              src={data.image}
              alt={data.title}
              height={100}
              width={100}
              className="object-cover w-full h-full"
            />
          </div>

          {/* Text */}
          <div>
            <h2 className="font-bold text-lg text-white">{data.title}</h2>
            <p className="text-sm text-white/90 mt-2">{data.description}</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
