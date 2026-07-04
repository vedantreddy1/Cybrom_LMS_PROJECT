"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { useEffect, useState } from "react";
import axios from "axios";

type RecognizeData = {
  maintitle: string;
  subtitle: string;
  logo: { logo: string }[];
  title: string;
  description: string;
  button: string;
  buttonlink: string;
  certificate: string;
  seal: string;
  bgimage: string;
  cards: { icon: string; title: string; description: string; bgcolor?: string }[];
  otherrecognizetitle: string;
  companylogos: { logo: string }[];
};

export default function RecognizeSection() {
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
  const [data, setRecognised] = useState<RecognizeData | null>(null);
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${api}/api/firstpage/recognised`);
      setRecognised(response?.data?.data[0] || null); 

    } catch (error) {

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  if (loading) {
    return <p className="text-center py-10">Loading...</p>;
  }

  if (!data) {
    return <p className="text-center py-10">No data available</p>;
  }

  return (
    <section
      className="relative py-12 px-6 bg-gray-50"
      style={{
        backgroundImage: `url(${data.bgimage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* Main Title */}
        <h2 className="text-3xl text-white font-bold mb-2">{data.maintitle}</h2>
        <p className="text-lg text-white">{data.subtitle}</p>

        {/* Logos */}
        <div className="flex justify-center gap-6 mt-6">
          {data.logo.map((item, i) => (
            <Image
              key={i}
              src={item.logo}
              alt={`logo-${i}`}
              width={80}
              height={80}
              className="h-16 w-auto object-contain"
            />
          ))}
        </div>

        {/* Title + Description */}
        <div className="mt-8">
          <h3 className="text-2xl text-white font-semibold">{data.title}</h3>
          <p className="mt-2 max-w-2xl mx-auto text-white">{data.description}</p>
          <a
            href={data.buttonlink}
            className="inline-block mt-4 bg-orange-600 text-white px-5 py-2 rounded-lg shadow hover:bg-orange-700 transition"
          >
            {data.button}
          </a>
        </div>

        {/* Certificate + Seal */}
        <div className="flex justify-center items-center gap-8 mt-10">
          <Image
            src={data.certificate}
            alt="certificate"
            width={200}
            height={150}
            className="object-contain"
          />
          <Image
            src={data.seal}
            alt="seal"
            width={120}
            height={120}
            className="object-contain"
          />
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {data.cards.map((card, i) => (
            <Card
              key={i}
              className="shadow-lg rounded-2xl overflow-hidden"
              style={{
                backgroundColor:
                  card.bgcolor && card.bgcolor !== "undefined" ? card.bgcolor : "white",
              }}
            >
              <CardContent className="p-6 text-center">
                <Image
                  src={card.icon}
                  alt={card.title}
                  width={60}
                  height={60}
                  className="mx-auto mb-4"
                />
                <h4 className="text-lg font-semibold">{card.title}</h4>
                <p className="text-sm text-gray-600 mt-2">{card.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Other Recognized + Company Logos */}
        <div className="mt-12">
          <h3 className="text-xl text-white font-bold">{data.otherrecognizetitle}</h3>
          <div className="flex justify-center flex-wrap gap-6 mt-4">
            {data.companylogos.map((logo, i) => (
              <Image
                key={i}
                src={logo.logo}
                alt={`companylogo-${i}`}
                width={80}
                height={80}
                className="h-14 w-auto object-contain"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
