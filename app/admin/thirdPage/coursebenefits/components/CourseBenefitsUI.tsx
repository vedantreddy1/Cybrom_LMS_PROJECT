"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";
import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface Program {
  _id: string;
  title: string;
  description: string;
  image: string;
}

type ProgramTitle = {
  title: string,
  subtitle: string
}

export default function CourseBenefitsUi() {
  const [courseBenefits, setCourseBenefits] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [titleData, setTitledata] = useState<ProgramTitle | null>(null)
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  useEffect(() => {
    async function fetchPrograms() {
      try {
        const res = await axios.get(`${api}/api/thirdpage/coursebenefits`);
        setCourseBenefits(res.data?.data || []); // ✅ access courseBenefits array
      } catch (err) {
        console.error("Failed to fetch courseBenefits:", err);
        setCourseBenefits([]);
      } finally {
        setLoading(false);
      }
    }

    fetchPrograms();
  }, []);

  const loadTitle = async () => {
    try {
      const response = await axios.get(`${api}/api/thirdpage/coursebenefitstitle/`);
      setTitledata(response.data?.data[0] || {})
    } catch (error) {
    }
  }

  useEffect(() => {
    loadTitle()
  }, [])

  return (
    <div className="w-full max-w-full mx-auto  ">
      <header className="font-bold text-center mb-8">
        <h1 className="font-normal text-sm pb-2">{titleData?.title}</h1>
        <h2 className="text-2xl font-bold text-orange-500">{titleData?.subtitle}</h2>
      </header>


      <section className="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-4 gap-5">
        {courseBenefits.map((item, index) => {
          return (
            <Card className="w-full p-0 shadow-md hover:shadow-lg transition" key={index}>
              <CardContent className="flex p-0 flex-col items-center text-center space-y-3">
                {/* Image Section */}
                <div className="w-full h-68 relative rounded-md overflow-hidden">
                  <Image
                    src={item?.image}
                    alt="image"
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Text Section */}
                <div className="p-3 flex items-center justify-center flex-col">
                  <h2 className="font-bold">{item?.title}</h2>
                  <h2 className="text-sm mt-4 pb-3">{item?.description}</h2>
                </div>
              </CardContent>
            </Card>

          );
        })}
      </section>
    </div>
  );
}
