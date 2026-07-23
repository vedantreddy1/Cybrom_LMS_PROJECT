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
// import HeroTable, { Hero } from "@/components/homePage/HeroTable";
// import { apiUrl } from "@/lib/getBaseUrl";

// async function getHeroes(): Promise<Hero[]> {
//   const url = apiUrl("/api/homepage/hero");

//   console.log("========== HERO URL ==========");
//   console.log(url);

//   const res = await fetch(url, {
//     cache: "no-store",
//   });

//   console.log("STATUS:", res.status);
//   console.log("CONTENT-TYPE:", res.headers.get("content-type"));

//   const text = await res.text();

//   console.log("FIRST 300 CHARS:");
//   console.log(text.slice(0, 300));

//   return JSON.parse(text);
// }

// export default async function HeroPage() {
//   const data = await getHeroes();

//   return (
//     <div className="p-6">
//       <h2 className="text-2xl font-bold mb-4">Hero Sections</h2>
//       <HeroTable data={data} />
//     </div>
//   );
// }