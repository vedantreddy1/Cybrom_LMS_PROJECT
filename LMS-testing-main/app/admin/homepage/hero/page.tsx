import HeroTable, { Hero } from "@/components/homePage/HeroTable";
import { apiUrl } from "@/lib/getBaseUrl";

async function getHeroes(): Promise<Hero[]> {
  const res = await fetch(apiUrl("/api/homepage/hero"), {
    cache: "no-store",
  });
  return res.json();
}

export default async function HeroPage() {
  const data = await getHeroes();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Hero Sections</h2>
      <HeroTable data={data} />
    </div>
  );
}
