export const dynamic = "force-dynamic";

import HomeHeroSection from "@/components/homePage/HomeHeroSection";
import { apiUrl } from "@/lib/getBaseUrl";

async function getHeroData() {
  try {
    const res = await fetch(apiUrl("/api/homepage/hero"), {
      cache: "no-store",
    });
    if (!res.ok) return null;

    const data = await res.json();
    return data?.[0] ?? null;
  } catch (error) {
    return null;
  }
}

export default async function HomeHeroPage() {
  const hero = await getHeroData();

  if (!hero) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] text-gray-500">
        <h1 className="text-2xl font-semibold text-gray-700 mb-2">Cybrom Technology</h1>
        <p>No hero section found. Please add one from Admin.</p>
      </div>
    );
  }

  return <HomeHeroSection data={hero} />;
}
