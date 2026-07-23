// app/(home)/RecognizedByPage.tsx
import RecognizedByClient from "./RecognizedByClient";
import { apiUrl } from "@/lib/getBaseUrl";

export default async function RecognizedByPage() {
  try {
    const res = await fetch(apiUrl("/api/firstpage/recognised"));

    const json = await res.json();
    const data = json?.data?.[0] || null;

    return <RecognizedByClient data={data} />;
  } catch (error) {
    console.error("Error fetching recognized data:", error);
    return (
      <div className="text-center py-20 text-gray-500">
        No recognized content available yet.
      </div>
    );
  }
}
