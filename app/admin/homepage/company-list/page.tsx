export const dynamic = "force-dynamic"; // <--- ADD THIS
export const revalidate = 0;

import CompanyLogoMarqueeClient from "./CompanyLogoMarquee";

export default async function CompanyListPage() {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const res = await fetch(`${baseUrl}/api/studentplacementrecord`, {
    cache: "no-store", // <--- prevent prerender caching
  });

  if (!res.ok) {
    return (
      <div className="flex justify-center items-center h-[50vh] text-red-500">
        ❌ Failed to load company logos
      </div>
    );
  }

  const json = await res.json();
  const students = json?.data || [];

  return <CompanyLogoMarqueeClient students={students} />;
}
