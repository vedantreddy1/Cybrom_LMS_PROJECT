"use client";

import React, { useCallback, useMemo } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter } from "next/navigation";
import { Badge } from "@/components/ui/badge";

export default function CategoriesCarousel({ categories = [] }: any) {
  const router = useRouter();

  // FILTER ONLY CAROUSEL TYPE
  const filtered = useMemo(() => {
    return categories.filter((c: any) => c.type === "carousel"|| "category");
  }, [categories]);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: "center" },
    [Autoplay({ delay: 25000 })],
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // CLICK HANDLER → redirect to blog with slug
  const handleRedirect = (cat: any) => {
    const slug = cat.blogs?.[0]?.slug;

    if (!slug) return; // No blog → do nothing

    router.push(`/blogs/${slug}`);
  };

  return (
    <div className="relative  mb-10">
      {/* <div className="absolute top-4 right-4">1 / {filtered.length}</div> */}
      {/* ← PREVIOUS BUTTON */}
      <Button
        variant="secondary"
        size="icon"
        onClick={(e) => {
          e.stopPropagation();
          scrollPrev();
        }}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 rounded-full "
      >
        <ChevronLeft className="h-6 w-6" />
      </Button>

      {/* → NEXT BUTTON */}
      <Button
        variant="secondary"
        size="icon"
        onClick={(e) => {
          e.stopPropagation();
          scrollNext();
        }}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 rounded-full "
      >
        <ChevronRight className="h-6 w-6" />
      </Button>

      {/* EMBLA CAROUSEL */}
      <div ref={emblaRef} className="overflow-hidden ">
        <div className="embla__container flex">
          {filtered.map((cat: any) => {
            // const heroBlog = cat.blogs?.[0];
            const heroBlog =
              cat.blogs?.find((b: any) => b.isFeatured) ||
              [...(cat.blogs || [])].sort(
                (a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999),
              )[0];

            if (!heroBlog) return null;

            return (
              <div
                key={cat._id}
                className="embla__slide flex-none w-full  cursor-pointer"
                onClick={() => handleRedirect(heroBlog)}
              >
                {/* <Card className="rounded-2xl overflow-hidden  border w-full  transition-all duration-300"> */}
                <Card
                  className="
group
rounded-2xl
overflow-hidden
border
w-full
transition-all
duration-300
hover:shadow-xl
hover:-translate-y-1
"
                >
                  <CardContent className="p-0 flex flex-col md:flex-row h-full">
                    {/* LEFT IMAGE */}
                    <div className="relative md:w-1/2 w-full h-[350px] md:h-[500px] overflow-hidden">
                      <Image
                        src={heroBlog?.image || cat.categoryImage}
                        alt={cat.categoryImage}
                        width={800}
                        height={600}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-r from-black/10 to-transparent" />
                    </div>

                    {/* RIGHT CONTENT */}
                    {/* <div className="md:w-1/2 w-full flex flex-col justify-center p-6">
                    <h2 className="text-2xl font-bold text-gray-900 mb-3">
                      {cat.categoryName}
                    </h2>

                    <p className="text-gray-600 text-base leading-relaxed">
                      {cat.longDescription?.text || "No description available."}
                    </p>
                  </div> */}
                    <div className="md:w-1/2 w-full flex flex-col justify-center p-6">
                      {/* {heroBlog?.isFeatured && (
                        <span className="inline-block px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold mb-3">
                          Featured Blog
                        </span>
                      )} */}
                      {/* <span className="px-2 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold">
                          {/* Featured */}
                      {/* {heroBlog?.isFeatured && <span>Featured</span>}
                        </span> */}
                      {/* <div className="flex items-center gap-2">
                        {heroBlog?.isFeatured && (
                          <span className="px-2 py-1 rounded-full bg-orange-100 text-orange-700 text-xs font-semibold">
                            Featured
                          </span>
                        )}

                        <span className="text-sm text-muted-foreground">
                          {cat.categoryName}
                        </span>
                      </div> */}
                      <div className="flex items-center gap-2 mb-3">
                        {heroBlog?.isFeatured && <Badge>Featured</Badge>}
                        <span className="text-sm font-medium text-muted-foreground">
                          {cat.categoryName}
                        </span>
                      </div>

                      {heroBlog ? (
                        <h2 className="text-4xl md:text-5xl leading-tight font-bold text-gray-900 mb-3">
                          {heroBlog?.title || "No featured blog available"}
                        </h2>
                      ) : (
                        <div className="p-6">No featured blog available</div>
                      )}

                      <p className="text-gray-600 line-clamp-3 text-lg leading-relaxed mb-4">
                        {heroBlog?.excerpt || heroBlog?.description}
                      </p>

                      {/* <div className="text-sm text-gray-500 mb-4">
                        {heroBlog?.author || "Cybrom Team"} •{" "}
                        {heroBlog?.readTime} min read
                      </div> */}
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>{heroBlog?.author}</span>

                        <span>•</span>

                        <span>{heroBlog?.readTime} min read</span>

                        <span>•</span>

                        <span>
                          {/* {new Date(heroBlog?.createdAt).toLocaleDateString()} */}
                          {heroBlog?.createdAt
                            ? new Date(heroBlog?.createdAt).toLocaleDateString()
                            : ""}
                        </span>
                      </div>
                      {/* <Button className="w-fit">Read Article</Button> */}
                      <div className="mt-6">
                        <Button size="lg">Read Full Article →</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

//           return (
//             <div
//               key={cat._id}
//               className="embla__slide flex-none w-full  cursor-pointer"
//               onClick={() => handleRedirect(heroBlog)}
//             >
//               {/* <Card className="rounded-2xl overflow-hidden  border w-full  transition-all duration-300"> */}
//               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//               <Card className="overflow-hidden hover:shadow-lg transition">
//                 <div className="relative h-52">
//                   <Image
//                     src={heroBlog?.image || "/placeholder.jpg"}
//                     alt={heroBlog?.title}
//                     fill
//                     className="object-cover"
//                   />
//                 </div>

//                 <CardContent className="p-5">
//                   {heroBlog?.isFeatured && (
//                     <Badge className="mb-3">Featured</Badge>
//                   )}

//                   <h3 className="font-bold text-xl line-clamp-2">
//                     {heroBlog?.title}
//                   </h3>

//                   <div className="text-sm text-muted-foreground mt-2">
//                     {new Date(heroBlog?.createdAt).toLocaleDateString()}
//                     {" • "}
//                     {heroBlog?.readTime || 5} min read
//                   </div>

//                   <p className="mt-3 line-clamp-3 text-gray-600">
//                     {heroBlog?.excerpt}
//                   </p>

//                   <div className="mt-4 flex items-center justify-between">
//                     <span>{heroBlog?.author || "Cybrom Team"}</span>

//                     <Link href={`/blogs/${heroBlog?.slug}`}>Read More →</Link>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   </div>
// );
