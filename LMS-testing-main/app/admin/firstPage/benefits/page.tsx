// app/benefits/page.tsx

import BenefitsTable from "@/components/firstPage/benefits/BenefitsTable";

async function getData() {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
    const res = await fetch(`${baseUrl}/api/firstpage/benefits`, { cache: "no-store" });



    if (!res.ok) throw new Error(`Failed to fetch data: ${res.status}`);

    const data = await res.json();
  
    return data;
  } catch (error) {
    console.error("Error fetching benefits:", error);
    return []; // fallback empty array
  }
}

export default async function BenefitsPage() {
  const benefits = await getData();
 const flattenedSections = benefits.flatMap((doc: any) => 
  doc.sections.map((section: any) => ({
    _id: section._id,
    sectionName: section.sectionName,
    items: section.items,
  }))
);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Benefits Sections</h1>
      <BenefitsTable data={flattenedSections} />
    </div>
  );
}
