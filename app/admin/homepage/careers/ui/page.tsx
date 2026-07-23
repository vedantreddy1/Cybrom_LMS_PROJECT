// app/(home)/HorizontalCareer/page.tsx
export const dynamic = "force-dynamic";
import HorizontalCareerCards from "./HorizontalCareer"; // client component
import { apiUrl } from "@/lib/getBaseUrl";

export default async function HorizontalCareer() {
  try {
    const res = await fetch(apiUrl("/api/homepage/careers"));
    if (!res.ok) {
      console.error(`Careers fetch failed: ${res.status} ${res.statusText}`);
      return <HorizontalCareerCards serverCareers={[]} />;
    }
    const raw = await res.json();
    const careers = Array.isArray(raw) ? raw.slice(0, 7) : [];
    return <HorizontalCareerCards serverCareers={careers} />;
  } catch (error) {
    console.error("Error fetching careers:", error);
    return <HorizontalCareerCards serverCareers={[]} />;
  }
}
