// app/admin/homepage/student-marquee/page.tsx

import StudentMarqueeClient from "./StudentMarqueeClient";
import { apiUrl } from "@/lib/getBaseUrl";
 
export default async function StudentMarqueePage() {
  // ✅ Server-side fetch for better performance
  try {
    const res = await fetch(apiUrl("/api/homepage/home-crousel"), {
      cache: "no-store",
    });
    if (!res.ok) {
      console.error(`Home carousel fetch failed: ${res.status} ${res.statusText}`);
      return <StudentMarqueeClient testimonialDoc={null} />;
    }

    const json = await res.json();
    const testimonialDoc = Array.isArray(json)
      ? json[0]
      : json?.data?.[0] || null;

    return <StudentMarqueeClient testimonialDoc={testimonialDoc} />;
  } catch (error) {
    console.error("Error fetching home carousel:", error);
    return <StudentMarqueeClient testimonialDoc={null} />;
  }
}
