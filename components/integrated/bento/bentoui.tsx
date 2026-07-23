"use client";

import { useEffect, useState } from "react";
import MagicBento from "@/components/integrated/bento/MagicBento";

// ✅ TypeScript type
interface BentoData {
  _id: string;
  tabName: string;
  images: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export default function BentoPageUi() {
  const [data, setData] = useState<BentoData[]>([]);
  const [selectedTab, setSelectedTab] = useState<string>("");

  // Fetch all Bento data
  const fetchData = async () => {
    try {
      const res = await fetch("/api/integrated/bento");
      if (!res.ok) throw new Error("Failed to fetch Bento data");
      const jsonData: BentoData[] = await res.json();
      setData(jsonData);

      // Set default selected tab
      if (jsonData.length > 0) setSelectedTab(jsonData[0].tabName);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filter images based on selected tab
  const selectedImages =
    data.find((item) => item.tabName === selectedTab)?.images || [];

  return (
    // bg-[linear-gradient(to_bottom,#141416,#0D0BAA)]
    <div className="p-6 space-y-6 flex flex-col items-center ">
      {/* Horizontal Tabs Centered */}
      <div className="relative w-full max-w-4xl ">
  <div className="flex justify-center gap-6">
    {data.map((item) => (
     <button
  key={item._id}
  onClick={() => setSelectedTab(item.tabName)}
  className={`relative  pb-3 text-bold text-2xl hover:border-b-2 font-medium transition-colors
    ${
      selectedTab === item.tabName
        ? "text-red-600"
        : "text-gray-600 hover:text-black"
    }`}
>
  {item.tabName}

  {/* Bottom gradient underline */}
  {selectedTab === item.tabName && (
    <span className="absolute left-0 bottom-0 w-full h-[3px] rounded-full">
      <span className="block w-full h-full bg-gradient-to-r from-blue-500 via-purple-500 to-white/40" />
    </span>
  )}
</button>

    ))}
  </div>
</div>


      {/* MagicBento Centered */}
   <div className="flex justify-center w-full">
  {selectedImages.length === 0 ? (
    <p className="text-gray-500 text-center">No images available for this tab.</p>
  ) : (
    <div className="w-full max-w-9xl mx-auto ">
      <MagicBento
        images={selectedImages}
        textAutoHide={true}
        enableStars={true}
        enableSpotlight={true}
        enableBorderGlow={true}
        enableTilt={true}
        enableMagnetism={true}
        clickEffect={true}
        spotlightRadius={300}
        particleCount={12}
        glowColor="132, 0, 255"
      />
    </div>
  )}
</div>

    </div>
  );
}
