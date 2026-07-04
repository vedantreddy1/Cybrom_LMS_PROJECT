'use client';

import axios from 'axios';
import Image from 'next/image';
import React, { useEffect, useState } from 'react';

type CardType = {
    _id: string;
    title: string;
    description: string;
    image: string | null;
    bgimage: string | null;
};

type BenefitFormValues = {
    _id: string;
    title: string;
    description: string;
    cards: CardType[];
};

export default function BenefitUICards() {
    const [benefit, setBenefit] = useState<BenefitFormValues | null>(null);
    const [loading, setLoading] = useState(false);
    const api = process.env.NEXT_PUBLIC_BASE_URL || 'https://cybrom.com';

   const fetchCards = async () => {
  setLoading(true);
  try {
    const res = await axios.get(`${api}/api/thirdpage/benefits`);
    const benefits = res?.data?.data || [];
    if (Array.isArray(benefits) && benefits.length > 0) {
      setBenefit(benefits[0]); 
    } else {
      setBenefit(null);
    }
  } catch (err) {
    console.error("Error fetching benefit:", err);
    setBenefit(null);
  } finally {
    setLoading(false);
  }
};


    useEffect(() => {
        fetchCards();
    }, []);

    const getCardClassName = (index: number) => {
        const layouts: Record<number, string> = {
            0: "col-span-1 sm:col-span-2 row-span-1",
            1: "col-span-1 row-span-1",
            2: "col-span-1 row-span-1",
            3: "col-span-1 row-span-1",
            4: "col-span-1 row-span-1",
            5: "col-span-1 row-span-1",
            6: "col-span-1 sm:col-span-2 row-span-1",
        };
        return layouts[index] || "col-span-1 row-span-1";
    };


    const Card = ({ card, index }: { card: CardType; index: number }) => {
        if (index === 0) {
            // Special layout for first card
            return (
                <div
                    className={`relative overflow-hidden rounded-lg shadow-lg cursor-pointer ${getCardClassName(
                        index
                    )}`}
                    style={{
                        backgroundImage: `url(${card.bgimage})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                    }}
                >
                    <div className="absolute inset-0"></div>
                    <div className="flex items-center justify-between p-5">
                        <div className="flex flex-col items-start justify-start h-full p-3">
                            <h3 className="text-2xl font-bold mb-2 text-white">
                                {card.title}
                            </h3>
                            <p className="text-base text-gray-200">{card.description}</p>
                        </div>
                        <div className="mb-4">
                            <Image
                                src={card.image || ''}
                                alt={card.title}
                                height={240}
                                width={240}
                                className="object-cover rounded-lg"
                            />
                        </div>
                    </div>
                </div>
            );
        }

        // Default layout for other cards
        return (
            <div
                className={`relative overflow-hidden rounded-lg shadow-lg cursor-pointer ${getCardClassName(
                    index
                )}`}
                style={{
                    backgroundImage: ` url(${card.bgimage})`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                }}
            >
                <div className="absolute inset-0 "></div>
                <div className="relative h-full p-6 flex flex-col items-center justify-between ">
                    <div className="mb-4">
                        <Image
                            src={card.image || ''}
                            alt={card.title}
                            height={200}
                            width={200}
                            className="object-cover"
                        />
                    </div>
                    <div className="flex flex-col items-start justify-start h-full">
                        <h3 className="text-xl font-bold mb-2 text-white">{card.title}</h3>
                        <p className="text-sm text-gray-200 line-clamp-2">
                            {card.description}
                        </p>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className=" min-h-screen my-24">
            <div className="max-w-full mx-auto">
                <h1 className="text-3xl font-bold text-orange-500 text-center">
                    {benefit?.title}
                </h1>
                <p className="text-sm font-bold text-gray-800 mb-8 text-center">
                    {benefit?.description}
                </p>

                {loading ? (
                    <div className="flex justify-center items-center min-h-[200px]">
                        <div className="text-gray-500 animate-pulse">Loading cards...</div>
                    </div>
                ) : benefit && benefit.cards?.length > 0 ? (
                    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 auto-rows-fr">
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
