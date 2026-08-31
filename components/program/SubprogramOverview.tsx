// app/admin/subprogram/SubprogramOverview.tsx
import Navbar from "@/components/ui/navbar";
import HeroSection from "../HeroSection";
import FeaturesUI from "@/app/admin/homepage/features/ui/page";
import AlumniData from "@/app/admin/firstPage/alumni/ui/page";
import HiringCompanies from "@/components/firstPage/hiring-companies/page";
// import VerticalTabs from "../CourseOverview/CourseUI";
import EduTabsCarousel from "@/app/admin/secondPage/projects/ui/EduTabsCarousel";
import LearningIndustryUI from "@/components/main_section/Internship";
import ConnectWithUsUI from "@/app/admin/secondPage/connect-with-us/ui/page";
import AdmissionProcessUIPage from "@/app/admin/secondPage/admissionprocess/components/AdmissionProcessUI";
import SmartDashboard from "@/app/admin/firstPage/smartdashboard/ui/page";
import { StudentPlacementsCarousel } from "@/components/AnimatedTestimonialsDemo";
import Faq from "../Faq";
import Footer from "@/app/admin/firstPage/footer/page";
// import OrbitGalleryClient from "@/app/admin/homepage/orbit/OrbitGalleryClient";

import { apiUrl } from "@/lib/getBaseUrl";
import EditorialBlogs from "../blogs/EditorialBlogs";
import dynamic from "next/dynamic";
import FooterWrapper from "@/app/admin/firstPage/footer/footer-wrapper";

const OrbitGalleryClient = dynamic(
  () => import("@/app/admin/homepage/orbit/OrbitGalleryClient"),
  {
    // ssr: false,
    loading: () => (
      <div className="h-[250px] animate-pulse bg-gray-100 rounded-xl" />
    ),
  },
);
const VerticalTabs = dynamic(
  () => import("../CourseOverview/CourseUI"),
  {
    loading: () => (
      <div className="min-h-[600px] animate-pulse bg-gray-100 rounded-xl" />
    ),
  }
);

// Helper function to fetch Orbit data
async function getOrbitData() {
  try {
    // const res = await fetch(apiUrl("/api/orbit"), { cache: "no-store" });
    const res = await fetch(apiUrl("/api/orbit"), {
      next: {
        revalidate: 3600,
      },
    });
    if (!res.ok) throw new Error("Failed to fetch orbit data");
    const data = await res.json();
    return data[0];
  } catch (error) {
    console.error("Error fetching orbit data:", error);
    return null;
  }
}

export default async function SubprogramOverview({
  subprogram,
  context,
}: {
  subprogram: {
    slug: string;
    title: string;
    description?: string;
    types?: { slug: string; title: string }[];
  };
  context?: {
    programSlug: string;
  };
}) {
  if (!subprogram) {
    // Show skeleton if subprogram is undefined
    return (
      <section className="p-6 space-y-6">
        <Navbar />
        <div className="space-y-4">
          <h1 className="sr-only">Program details</h1>
          <div className="h-10 w-2/3 bg-gray-300 rounded-md animate-pulse" />
          <div className="h-6 w-1/2 bg-gray-300 rounded-md animate-pulse" />
          <div className="h-64 w-full rounded-xl bg-gray-300 animate-pulse" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
          <div className="h-40 w-full bg-gray-300 rounded-md animate-pulse" />
          <div className="h-40 w-full bg-gray-300 rounded-md animate-pulse" />
          <div className="h-40 w-full bg-gray-300 rounded-md animate-pulse" />
        </div>
      </section>
    );
  }

  // Server-side fetch Orbit data
  const orbitData = await getOrbitData();
  const galleryItems = orbitData?.students.map((s: any) => ({
    image: s.image,
    text: s.name || "Unnamed Student",
  }));
  console.log("TYPE CONTEXT", context);
  return (
    <>
      <Navbar />
      <main className="pt-[100px] md:pt-[120px]">
        {/* Hero Section */}
        <HeroSection
          title={subprogram.title}
          description={subprogram.description}
          slug={subprogram.slug}
        />

        {/* Orbit Gallery */}
        {/* {galleryItems && <OrbitGalleryClient items={galleryItems} />} */}
        {galleryItems && (
          <section className="mt-10">
            <OrbitGalleryClient items={galleryItems} />
          </section>
        )}
        {/* Features Section */}
        {/* <FeaturesUI /> */}

        {/* Alumni Section */}
        <AlumniData />

        {/* Hiring Companies */}
        <HiringCompanies slug={subprogram.slug} />

        {/* Vertical Tabs */}
        <VerticalTabs urlslug={subprogram.slug} slug={subprogram.slug} />

        {/* Projects Carousel */}
        <EduTabsCarousel slug={subprogram.slug} />

        {/* Internship / Learning Section */}
        <LearningIndustryUI />

        {/* Connect With Us */}
        <ConnectWithUsUI />

        {/* Admission Process */}
        <AdmissionProcessUIPage />

        {/* Smart Dashboard */}
        {/* <SmartDashboard /> */}

        {/* Student Placements Carousel */}
        {/* <StudentPlacementsCarousel /> */}

        {/* FAQ */}
        <Faq slug={subprogram.slug} />
        <EditorialBlogs
          programSlug={context?.programSlug}
          subprogramSlug={subprogram.slug}
        />

        {/* Footer */}
        <FooterWrapper />
      </main>
    </>
  );
}
