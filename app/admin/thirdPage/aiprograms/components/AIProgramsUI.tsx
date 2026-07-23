"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import axios from "axios";
import { ThumbsDown, ThumbsUp } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";

interface Program {
  _id: string;
  title: string;
  subtitles: { _id: string; subtitle: string }[];
}

type ProgramTitle = {
  title: string,
  buttontext: string,
  buttonlink: string,
}

export default function AIProgramsUI() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);
  const [titleData, setTitledata] = useState<ProgramTitle | null>(null)
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  useEffect(() => {
    async function fetchPrograms() {
      try {
        const res = await axios.get(`${api}/api/thirdpage/aiprograms`);
        setPrograms(res.data.programs || []); // ✅ access programs array
      } catch (err) {
        setPrograms([]);
      } finally {
        setLoading(false);
      }
    }

    fetchPrograms();
  }, []);

  const loadTitle = async () => {
    try {
      const response = await axios.get(`${api}/api/thirdpage/aiprogramstitle/`);
      setTitledata(response.data?.programs[0] || {})
    } catch (error) {
    }
  }

  useEffect(() => {
    loadTitle()
  }, [])

  return (
    <div className="w-full max-w-6xl mx-auto py-10 p-3">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-orange-600 mb-8">
        {titleData?.title}
      </h2>


      <section className="grid grid-cols-1 bg-transparent md:grid-cols-3">
        {programs.map((item, index) => {
          // Choose icon component and color based on card index
          let Icon = null;
          let iconColor = "";

          if (index === 1) {
            Icon = ThumbsUp;
            iconColor = "text-green-600";
          } else if (index === 2) {
            Icon = ThumbsDown;
            iconColor = "text-gray-500";
          }

          return (
            <Card
              key={index}
              className={`p-0 pt-5 rounded-md overflow-hidden bg-transparent shadow-transparent ${index === 1 ? "border border-[#175F8E]" : "border-none"}`}
            >
              <CardContent className={`${index % 2 !== 0 ? "text-[#175F8E]" : ""}`}>
                <h2 className="text-center font-bold">{item?.title}</h2>
              </CardContent>

              <CardContent className={`p-0 ${index % 2 !== 0 ? "" : ""}`}>
                {item?.subtitles.map((sub, subIndex) => (
                  <div className="flex flex-col items-start w-full" key={subIndex}>
                    <header
                      className={`pb-2 h-20 mb-2 flex items-center w-full justify-start gap-4 ${subIndex % 2 === 0 ? "bg-gray-100 dark:text-black" : ""
                        }`}
                    >
                      <span className="p-2">
                        {Icon && <Icon size={18} className={iconColor} />}
                      </span>
                      <h2 className="p-2">{sub.subtitle}</h2>
                    </header>

                  </div>
                ))}
              </CardContent>
            </Card>
          );
        })}
      </section>


      <div className="text-center mt-6">
        <Button className="bg-[#DB5616] hover:bg-orange-600 text-white font-semibold py-2 px-6 rounded-lg shadow-md md:w-65">
          <Link href={titleData?.buttonlink || '/'}>{titleData?.buttontext}</Link>
        </Button>
      </div>
    </div>
  );
}
