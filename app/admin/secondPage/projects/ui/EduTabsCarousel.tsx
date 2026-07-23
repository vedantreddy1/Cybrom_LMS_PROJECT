"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

interface ProjectSlug {
  slug: string;
}

export default function EduTabsCarousel({ slug }: ProjectSlug) {
  const [activeTabIndex, setActiveTabIndex] = useState(0);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [projects, setProjects] = useState<any[]>([]);
  const [projectsTitle, setProjectsTitle] = useState<any>({});
  const [loading, setLoading] = useState(false);

  // Load title
  const loadTitle = async () => {
    setLoading(true);
    try {
      const response = await axios.get(`${api}/api/secondPage/projectstitle`);
      setProjectsTitle(response.data.data[0] || {});
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to load title ❌");
    } finally {
      setLoading(false);
    }
  };

  // Load Data based on new structure
const loadData = async () => {
  setLoading(true);

  try {
    const response = await axios.get(`${api}/api/secondPage/projects`);
    const all = response.data?.data || [];

    const matchedProjects: any[] = [];

    all.forEach((doc: any) => {
      doc.projects?.forEach((proj: any) => {
        const typeMatch = proj.types?.some(
          (t: string) => t.toLowerCase() === slug.toLowerCase()
        );

        const subprogramMatch =
          doc.subprogram?.toLowerCase() === slug.toLowerCase();

        if (typeMatch || subprogramMatch) {
          matchedProjects.push({
            tabtitle: proj.tabtitle,
            tabs: proj.tabs || [],
          });
        }
      });
    });

    setProjects(matchedProjects);
  } catch (error: any) {
    toast.error(error.response?.data?.message || "Failed to load projects ❌");
  } finally {
    setLoading(false);
  }
};


  useEffect(() => {
    loadData();
    loadTitle();
  }, [slug]);

  // Resolve active structure
  const activeProject = projects[activeTabIndex];
  const activeContent = activeProject?.tabs?.[carouselIndex];
  const currentImage = activeContent?.images?.[currentImageIndex];

  // Auto image rotation
  useEffect(() => {
    if (!activeContent?.images?.length) return;

    const interval = setInterval(() => {
      setCurrentImageIndex(
        (prev) => (prev + 1) % activeContent.images.length
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [activeTabIndex, carouselIndex, activeContent?.images?.length]);

  // Reset image index when switching slides
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [activeTabIndex, carouselIndex]);

  // Slides
  const nextSlide = () => {
    if (!activeProject?.tabs?.length) return;
    setCarouselIndex((prev) =>
      prev === activeProject.tabs.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    if (!activeProject?.tabs?.length) return;
    setCarouselIndex((prev) =>
      prev === 0 ? activeProject.tabs.length - 1 : prev - 1
    );
  };

  // Loading UI
  if (loading) {
    return (
      <section className="w-full bg-white text-center py-24 animate-pulse">
        <div className="max-w-3xl mx-auto">
          <div className="h-8 w-64 bg-gray-200 rounded mx-auto"></div>
          <div className="h-4 w-80 bg-gray-200 rounded mx-auto mt-4"></div>
        </div>

        <div className="flex justify-center gap-6 mt-10">
          {[1, 2, 3, 4].map((_, i) => (
            <div key={i} className="h-8 w-28 bg-gray-200 rounded"></div>
          ))}
        </div>

        <div className="relative mx-auto max-w-[1300px] mt-16 p-[10px] rounded-3xl bg-gray-100">
          <div className="bg-white rounded-3xl p-8">
            <div className="h-6 w-48 bg-gray-200 rounded mb-3"></div>
            <div className="h-4 w-72 bg-gray-200 rounded mb-8"></div>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="space-y-4 w-full md:w-1/2">
                {[1, 2, 3].map((_, i) => (
                  <div key={i}>
                    <div className="h-4 w-32 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 w-full bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>

              <div className="w-[711px] h-[400px] bg-gray-200 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (!projects.length) {
    return null;
  }

  return (
    <section className="w-full bg-white text-center py-24">

      {/* Title */}
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl md:text-4xl font-bold text-gray-900">
          {projectsTitle?.Heading}
        </h1>
        <p className="text-sm md:text-base text-gray-500 mt-3">
          {projectsTitle?.Subheading}
        </p>
      </div>

      {/* Tabs */}
      <section className="flex items-center justify-center">
        <div className="flex w-full px-4 mt-8 md:w-fit md:px-10 overflow-x-auto whitespace-nowrap scrollbar-hide border-b-3 border-gray-100">
          <div className="flex gap-6 text-gray-500">
            {projects.map((tab, i) => (
              <button
                key={i}
                onClick={() => {
                  setActiveTabIndex(i);
                  setCarouselIndex(0);
                }}
                className={`pb-2 transition-all border-b-3 ${activeTabIndex === i
                    ? "text-orange-600 border-orange-600 font-semibold"
                    : "border-transparent hover:text-orange-600"
                  }`}
              >
                {tab.tabtitle}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      {activeContent && (
        <>
          <div className="relative mx-auto max-w-[1300px] p-[10px] rounded-3xl bg-gradient-to-t from-[#DB5616] via-[#f89a5d] to-[#ffddc5] shadow-md mt-10">
            <section className="relative flex flex-col justify-between items-center rounded-3xl bg-white p-8 transition-all duration-500">

              {/* Heading */}
              <div className="flex items-start flex-col justify-center w-full">
                <h2 className="text-2xl font-semibold text-orange-600">
                  {activeContent.tabHeading}
                </h2>
                <p className="text-gray-600 text-sm text-start mt-1">
                  {activeContent.tabSubheading}
                </p>
              </div>

              {/* Content + Image */}
              <div className="relative w-full flex flex-col md:flex-row justify-between items-start mt-10 transition-all duration-500">

                {/* Left side - Contents */}
                <div className="w-full md:w-1/4 text-left space-y-4 max-h-[200px] md:max-h-none overflow-y-auto md:overflow-visible pr-2 order-2 md:order-1">
                  <div className="space-y-3 text-sm text-gray-700">
                    {activeContent.contents?.map((f: any, idx: number) => (
                      <div key={idx}>
                        <h3 className="font-semibold text-md">{f.title}</h3>
                        <p>{f.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right side - Carousel */}
                <div className="relative w-full md:w-[711px] h-[250px] md:h-[400px] mt-2 md:mt-0 flex justify-center items-center mx-auto order-1 md:order-2 mb-3 md:mb-0">
                  <div className="p-[10px] rounded-2xl bg-gradient-to-br from-[#DB5616] via-[#f89a5d] to-[#ffddc5] w-full h-full">
                    <div className="relative rounded-2xl w-full h-full overflow-hidden bg-gray-900">

                      {/* Image */}
                      {currentImage ? (
                        <Image
                          key={currentImage.url}
                          src={currentImage.url}
                          alt={activeContent.tabHeading || "Project Image"}
                          width={711}
                          height={400}
                          className="rounded-2xl border-none transition-all duration-700 ease-in-out object-contain w-full h-full"
                        />
                      ) : (
                        <div className="w-full h-full rounded-xl flex items-center justify-center text-gray-400">
                          No image
                        </div>
                      )}

                      {/* Dots */}
                      {activeContent.images?.length > 1 && (
                        <div className="absolute bottom-3 flex gap-2 left-1/2 -translate-x-1/2">
                          {activeContent.images.map((_: any, i: number) => (
                            <span
                              key={i}
                              className={`w-2 h-2 rounded-full transition-all ${i === currentImageIndex
                                  ? "bg-white"
                                  : "bg-gray-500"
                                }`}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Desktop Arrows */}
                  <button
                    onClick={prevSlide}
                    className="hidden md:flex absolute top-1/2 -translate-y-1/2 -left-[28px] text-[#DB5616] bg-orange-100 p-2 rounded-full hover:bg-orange-200 transition z-20"
                  >
                    <ChevronLeft size={38} strokeWidth={2.5} />
                  </button>
                  <button
                    onClick={nextSlide}
                    className="hidden md:flex absolute top-1/2 -translate-y-1/2 -right-[28px] text-[#DB5616] bg-orange-100 p-2 rounded-full hover:bg-orange-200 transition z-20"
                  >
                    <ChevronRight size={38} strokeWidth={2.5} />
                  </button>
                </div>
              </div>

              {/* Mobile Arrows */}
              <div className="flex md:hidden justify-center items-center gap-6 mt-4">
                <button
                  onClick={prevSlide}
                  className="text-[#DB5616] bg-orange-100 p-2 rounded-full hover:bg-orange-200 transition"
                >
                  <ChevronLeft size={30} strokeWidth={2.5} />
                </button>
                <button
                  onClick={nextSlide}
                  className="text-[#DB5616] bg-orange-100 p-2 rounded-full hover:bg-orange-200 transition"
                >
                  <ChevronRight size={30} strokeWidth={2.5} />
                </button>
              </div>

            </section>
          </div>
        </>
      )}
    </section>
  );
}
