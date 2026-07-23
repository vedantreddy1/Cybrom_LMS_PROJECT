'use client';

import axios from 'axios';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';

type CardType = {
    _id: string;
    title: string;
    description: string;
    bgimage: string | null;
    bgcolor: string;
};

type FeaturesValue = {
    _id: string;
    title: string;
    description: string;
    cards: CardType[];
};

export default function FeaturesUI() {
    const [benefit, setBenefit] = useState<FeaturesValue | null>(null);
    const [loading, setLoading] = useState(false);
    const api = process.env.NEXT_PUBLIC_BASE_URL || 'https://cybrom.com';

    const fetchCards = async () => {
        setLoading(true);
        try {
            const res = await axios.get(`${api}/api/homepage/features`);
            setBenefit(res?.data?.data[0]);
        } catch (err) {
            console.error('Error fetching benefit:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCards();
    }, []);

    const getCardClassName = (index: number) => {
        const layouts: Record<number, string> = {
            0: 'col-span-1 sm:col-span-2 lg:col-span-2 row-span-1',
            1: 'col-span-1 sm:col-span-1 lg:col-span-1 row-span-1',
            2: 'col-span-1 sm:col-span-1 lg:col-span-1 row-span-1',
            3: 'col-span-1 sm:col-span-2 lg:col-span-2 row-span-1',
        };
        return layouts[index] || 'col-span-1 row-span-1';
    };

const Card = ({ card, index }: { card: CardType; index: number }) => {
  const cardBg = card.bgcolor || "#ffffff"; // fallback background color

  // For index 1 & 2 (vertical cards)
  if (index === 1 || index === 2) {
    return (
      <div
        className={`relative overflow-hidden h-80 rounded-3xl shadow-lg cursor-pointer ${getCardClassName(index)}`}
        style={{
          backgroundColor: cardBg,
          backgroundImage: card.bgimage ? `url(${card.bgimage})` : undefined,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="flex items-end h-full justify-between p-5 bg-gradient-to-t from-black/30 to-transparent">
          <div className="flex flex-col items-start justify-end h-full p-3">
            <h3 className="text-2xl font-bold mb-2 text-white">{card.title}</h3>
            <p className="text-base text-white whitespace-pre-line">{card.description}</p>
          </div>
        </div>
      </div>
    );
  }

  // Index 3 (horizontal card with image on right)
  if (index === 3) {
    return (
      <div
        className={`relative overflow-hidden h-80 rounded-3xl shadow-lg cursor-pointer ${getCardClassName(index)}`}
        style={{ backgroundColor: cardBg }}
      >
        <div className="flex flex-col md:flex-row items-end h-full justify-between gap-4">
          {/* Left side - text */}
          <div className="flex flex-col items-start justify-end h-full p-5 flex-1  from-black/30 to-transparent">
            <h3 className="text-xl md:text-2xl font-bold mb-2 text-white">{card.title}</h3>
            <p className="text-sm md:text-base text-white whitespace-pre-line">{card.description}</p>
          </div>

          {/* Right side - image */}
          <div className="w-full md:w-auto md:h-72 flex justify-center md:justify-end">
            <Image
              src={card.bgimage || "/placeholder.png"}
              alt="bgimage"
              height={200}
              width={200}
              loading="lazy"
              className="object-contain h-50 w-full md:h-72 md:w-auto "
            />
          </div>
        </div>
      </div>
    );
  }

  // Default card layout
  return (
    <div
      className={`relative overflow-hidden rounded-3xl shadow-lg cursor-pointer ${getCardClassName(index)}`}
      style={{
        backgroundColor: cardBg,
        backgroundImage: card.bgimage ? `url(${card.bgimage})` : undefined,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col items-start justify-end p-5 h-full bg-gradient-to-t from-black/30 to-transparent">
        <h3 className="text-xl font-bold mb-2 text-white">{card.title}</h3>
        <p className="text-sm text-white line-clamp-2 whitespace-pre-line">{card.description}</p>
      </div>
    </div>
  );
};


    const SkeletonCard = ({ index }: { index: number }) => {
        return (
            <div
                className={`relative overflow-hidden h-80 rounded-3xl shadow-lg animate-pulse bg-gray-200 ${getCardClassName(index)}`}
            >
                <div className="absolute bottom-0 left-0 w-full p-5">
                    <div className="h-6 bg-gray-300 rounded w-3/4 mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                </div>
            </div>
        );
    };

    return (
        <div className="py-16">
            <div className="container mx-auto px-4 lg:px-28">
                {/* Header */}
                <header className="flex flex-col items-center justify-center mb-12">
                    {/* <h1 className="text-3xl max-w-xl font-bold text-black text-center">{benefit?.title}</h1> */}
                    <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center">
              <span className="text-[#DB5616]">
                {benefit?.title?.slice(0, Math.ceil(benefit?.title?.length / 2))}
              </span>
              <span className="text-black">
                {benefit?.title?.slice(Math.ceil(benefit?.title?.length / 2))}
              </span>
            </h2>
                    <p className="text-[24px] max-w-full text-black mt-4 text-center">{benefit?.description}</p>
                </header>

                {/* Cards Grid */}
                {loading ? (
                    <div className="grid gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 auto-rows-fr">
                        {Array.from({ length: 4 }).map((_, i) => (
                            <SkeletonCard key={i} index={i} />
                        ))}
                    </div>
                ) : benefit && benefit.cards?.length > 0 ? (
                    <div className="grid gap-6 md:gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 auto-rows-fr">
                        {benefit.cards.map((card, index) => (
                            <Card key={card._id} card={card} index={index} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center text-gray-400">No cards available.</div>
                )}
            </div>
        </div>
    );
}
