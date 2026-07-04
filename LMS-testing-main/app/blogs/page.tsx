import ClientPage from "./ClientPage";
import Navbar from "@/components/ui/navbar";
import FooterWrapper from "@/app/admin/firstPage/footer/footer-wrapper";
import { buildFallbackMetadata } from "@/lib/seoMetadata";

export async function generateMetadata() {
  // return buildFallbackMetadata(
  //   "/blogs",
  //   "Blogs",
  //   "Read the latest articles, guides, and tech insights from Cybrom Technology."
  // );
  return buildFallbackMetadata(
    "/blogs",
    "Cybrom Blogs | Tech Articles, Career Guides & Industry Insights",
    "Explore expert articles on AI, Full Stack Development, Cyber Security, Data Science, Career Guidance, and technology trends from Cybrom Technology.",
  );
}

export default async function CategoriesPage() {
  const apiUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
  // const res = await fetch(`${apiUrl}/api/categories`, {
  //   cache: "no-store",
  // });

  // const categories = await res.json();
  const res = await fetch(`${apiUrl}/api/categories`, {
    cache: "no-store",
  });

  if (!res.ok) {
    return (
      <>
        <Navbar />
        <main className="pt-[100px] md:pt-[120px]">
          <div className="text-center py-20">Failed to load blogs.</div>
        </main>
        <FooterWrapper />
      </>
    );
  }

  const categories = await res.json();

  return (
    <>
      {/* Navbar Component */}
      <Navbar />

      {/* Main Content (ClientPage) */}
       <main className="pt-[100px] md:pt-[120px]">
      <ClientPage categories={categories} />
</main>
      {/* Footer Component */}
      <FooterWrapper />
    </>
  );
}
