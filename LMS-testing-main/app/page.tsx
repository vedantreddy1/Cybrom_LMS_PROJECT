import Navbar from "@/components/ui/navbar";
import FooterWrapper from "@/app/admin/firstPage/footer/footer-wrapper";
import HomePageSections from "@/components/home/HomePageSections";
import { fetchSEOBySlug } from "@/lib/seoApi";
import { buildMetadataFromSeo } from "@/lib/seoMetadata";

export async function generateMetadata() {
  const seo = await fetchSEOBySlug("home");
  return buildMetadataFromSeo(seo, "/");
}

export default function HomeServerPage() {
 
  return (
    <>
      <Navbar />
      <div className=" md:mt-[15vh]">
        <HomePageSections /> 
      </div>
      <FooterWrapper />
    </>
  );
}
