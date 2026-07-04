// ✅ Server Component
import WhyUsClient from "./WhyUsClient";
import { apiUrl } from "@/lib/getBaseUrl";

export default async function WhyUsPage() {
  let data = null;
  try {
    const response = await fetch(apiUrl("/api/homepage/whyus"), {
      cache: "no-store",
    });
    const json = await response.json();
    data = json?.data?.[0] || null;
  } catch (error) {
    console.error("❌ Failed to load Why Us data:", error);
  }

  return <WhyUsClient data={data} />;
}
