import NewsCarouselClient from "./NewsCarouselClient";
import { apiUrl } from "@/lib/getBaseUrl";

type NewsItem = {
  id: string;
  title: string;
  image: string;
  description?: string;
};

async function getNews(): Promise<NewsItem[]> {
  try {
    const res = await fetch(apiUrl("/api/homepage/news"), {
      next: { revalidate: 60 }, // ISR (recommended)
    });

    if (!res.ok) {
      throw new Error(`Failed with status ${res.status}`);
    }

    const data = await res.json();

    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching news:", error);
    return [];
  }
}

// components/homePage/NewsServer.tsx
export default async function NewsServer() {
  const news = await getNews();

  return <NewsCarouselClient news={news} />;
}