// export const dynamic = "force-dynamic";
import dynamic from "next/dynamic";
import HighlightComp from "@/components/HighlightComp";
// import OrbitGalleryClient from "./OrbitGalleryClient";
import { apiUrl } from "@/lib/getBaseUrl";
const OrbitGalleryClient = dynamic(() => import("./OrbitGalleryClient"), {
  // ssr: false,
  loading: () => <div className="h-[250px]" />,
});
async function getOrbitData() {
  try {
    const res = await fetch(apiUrl("/api/orbit"), {
      next: {
        revalidate: 3600,
      },
    });
    if (!res.ok) {
      console.error(`Orbit fetch failed: ${res.status} ${res.statusText}`);
      return null;
    }
    const data = await res.json();
    return Array.isArray(data) && data.length > 0 ? data[0] : null;
  } catch (error) {
    console.error("Error fetching orbit data:", error);
    return null;
  }
}

export default async function OrbitServerPage() {
  const data = await getOrbitData();

  if (!data) return null;

  const galleryItems = data.students.map((student: any) => ({
    image: student.image,
    text: student.name || "Unnamed Student",
  }));

  return (
    <section className="w-full mt-12">
      <div className="container mx-auto max-w-full">
        <h2 className="text-3xl text-center md:text-4xl font-bold text-black ">
          <div className="mt-2 text-xl md:text-3xl font-bold">
            <HighlightComp
              title={data?.headingTitle || "Orbit Gallery"}
              highlight={data?.highlightWord}
            />
          </div>
        </h2>

        {/* Client-only gallery */}
        <OrbitGalleryClient items={galleryItems} />
      </div>
    </section>
  );
}
