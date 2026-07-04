"use client";

import React, { useEffect, useState } from "react";
import MagicBentoStatic from "@/components/integrated/bento/MagicBentoStatic";

export default function BentoStatic() {
  const [cards, setCards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        const res = await fetch("/api/integrated/feature-section");
        const data = await res.json();

        if (!res.ok || !Array.isArray(data)) {
          setCards([]);
          return;
        }

        // Flatten all items from all feature sections
        const allItems: any[] = data.flatMap((section: any) => {
          const items = Array.isArray(section?.items) ? section.items : [];
          return items.map((item: any) => ({
            title: item.titleText,
            description: item.description,
            label: item.subHeading,
            imageUrl: item.image,
            color: "#060010",
          }));
        });

        setCards(allItems);
      } catch (err) {
        console.error("Failed to fetch cards:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCards();
  }, []);

  if (loading) return <div className="text-white text-center mt-20">Loading...</div>;


  return (
    <div className="w-full min-h-screen flex flex-col justify-center items-center p-4 bg-[linear-gradient(to_bottom,#141416,#0D0BAA)]">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
          Explore Our Features
        </h1>
        <p className="text-lg md:text-2xl text-gray-300">
          Discover the power of interactive Bento cards with animations
        </p>
      </div>

      <div className="w-full max-w-[1400px]">
        <MagicBentoStatic
          cards={cards} // pass real data
          textAutoHide={true}
          enableStars={true}
          enableSpotlight={true}
          enableBorderGlow={true}
          enableTilt={true}
          enableMagnetism={true}
          clickEffect={true}
        />
      </div>
    </div>
  );
}
