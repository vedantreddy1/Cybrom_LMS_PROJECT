export const dynamic = "force-dynamic";

import CurriculumClient from "./CurriculumClient";
import { baseUrl } from '@/lib/getBaseUrl';
import { buildFallbackMetadata } from "@/lib/seoMetadata";

export async function generateMetadata() {
  return buildFallbackMetadata(
    "/integrated-programs/bca",
    "BCA Integrated Program",
    "Explore the BCA integrated curriculum at Cybrom Technology."
  );
}

async function getCurriculum() {
  const apiPath = '/api/integrated/curriculums/bca';
  const url = new URL(apiPath, baseUrl);
  
  const res = await fetch(url, {
    cache: "no-store",
  });

  if (!res.ok) {
    console.error(`Failed to fetch curriculum from ${url}:`, await res.text());
    return null;
  }

  return res.json();
}

export default async function Page() {
  const data = await getCurriculum();

  if (!data) {
    return (
      <div className="text-center py-20">
        <h1 className="text-3xl font-bold mb-4">BCA Curriculum</h1>
        <p className="text-gray-500">No curriculum found</p>
      </div>
    );
  }

  return <CurriculumClient curriculum={data} />;
}
