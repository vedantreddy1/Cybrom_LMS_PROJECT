"use client";
import React, { useEffect, useState } from "react";
import TrueFocus from "@/components/TrueFocus";
import axios from "axios";
import { toast } from "sonner";
import { Compare } from "@/components/ui/compare";

type RoleData = {
  text: string;
  image: string | null;
  description: string;
};

type Comparison = {
  _id: string;
  cybrom: RoleData;
  competitor: RoleData;
};

const CACHE_KEY = "comparison_data";
const CACHE_TTL = 1000 * 60 * 60 * 6; // 6 hours

const ClientComparisonPage = () => {
  const [comparisons, setComparisons] = useState<Comparison[]>([]);
  const [loading, setLoading] = useState(true);
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  // ✅ Load from cache
  const loadFromCache = () => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (!cached) return null;

      const { data, timestamp } = JSON.parse(cached);
      if (Date.now() - timestamp > CACHE_TTL) {
        localStorage.removeItem(CACHE_KEY);
        return null;
      }
      return data;
    } catch {
      return null;
    }
  };

  // ✅ Save to cache
  const saveToCache = (data: any[]) => {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ data, timestamp: Date.now() })
    );
  };

  // ✅ Load data (with caching)
  const loadData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${api}/api/homepage/comparison`);
      const fetchedData = response.data?.data || [];
      setComparisons(fetchedData);
      saveToCache(fetchedData);
    } catch (error: any) {
      console.error("Error loading data:", error);
      toast.error(error.response?.data?.message || "Failed to load comparisons ❌");
    } finally {
      setLoading(false);
    }
  };

  // ✅ On mount: try cache first
  useEffect(() => {
    const cachedData = loadFromCache();
    if (cachedData) {
      setComparisons(cachedData);
      setLoading(false);
    } else {
      loadData();
    }
  }, []);

  // ✅ Skeleton UI
  const SkeletonCard = () => (
    <div className="p-3 border rounded-3xl bg-neutral-100 dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 animate-pulse">
      <div className="h-[250px] md:h-[350px] w-full bg-neutral-300/40 dark:bg-neutral-700/40 rounded-xl"></div>
      <div className="mt-4 h-4 w-3/4 bg-neutral-300/50 dark:bg-neutral-700/50 rounded-md mx-auto"></div>
      <div className="mt-3 h-3 w-1/2 bg-neutral-300/30 dark:bg-neutral-700/30 rounded-md mx-auto"></div>
    </div>
  );

  return (
    <section className="p-3 m-4">
      {/* <TrueFocus
        sentence="Competitors vs Cybrom"
        manualMode={true}
        blurAmount={5}
        borderColor="red"
        animationDuration={1}
        pauseBetweenAnimations={1}
      /> */}

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3">
        {loading
          ? // Show skeletons
            Array(6)
              .fill(0)
              .map((_, index) => <SkeletonCard key={index} />)
          : // Show actual data
            comparisons.map((item, index) => (
              <div
                key={index}
                className="p-3 border rounded-3xl dark:bg-neutral-900 bg-neutral-100 border-neutral-200 dark:border-neutral-800"
              >
                <Compare
                  firstImage={item.cybrom.image || ""}
                  secondImage={item.competitor.image || ""}
                  firstImageClassName=" object-center"
                  secondImageClassname=" object-center"
                  className="h-[350px] w-full "
                  slideMode="hover"
                />
                <div className="text-center mt-4">
                  <h3 className="text-lg font-semibold text-[#DB5616]">
                    {item.cybrom.text}
                  </h3>
                  <p className="text-sm text-neutral-400 mt-2">
                    {item.cybrom.description}
                  </p>
                </div>
              </div>
            ))}
      </div>
    </section>
  );
};

export default ClientComparisonPage;
