import { apiUrl } from "@/lib/getBaseUrl";

export async function getHomepageContent(slug: string) {
  try {
    const res = await fetch(apiUrl(`/api/homepage-content?slug=${slug}`));

    if (!res.ok) {
      throw new Error(`Failed to fetch: ${res.status}`);
    }

    return await res.json();
  } catch (error) {
    console.error("Error in getHomepageContent:", error);
    return null;
  }
}
