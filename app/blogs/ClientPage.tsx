"use client";

import React, { useState, useEffect } from "react";
import CategoryTabsVertical from "./components/CategoryList";
import BlogList from "./components/BlogList";
import CategoriesCarousel from "./categories-carousel/CategoriesCarousel";
import BlogCourse from "@/components/homePage/BlogCourse";
import Contactblog from "@/components/contactblogs/Contactblog";

// Skeleton Loader Component
const SkeletonLoader = ({
  type,
}: {
  type: "category" | "blog" | "carousel";
}) => {
  switch (type) {
    case "category":
      return (
        <div className="w-full h-10 bg-gray-200 rounded-md animate-pulse mb-4" />
      );
    case "blog":
      return (
        <div className="space-y-4">
          <div className="h-8 bg-gray-200 rounded-md animate-pulse mb-2" />
          <div className="h-6 bg-gray-200 rounded-md animate-pulse mb-2" />
          <div className="h-4 bg-gray-200 rounded-md animate-pulse" />
        </div>
      );
    case "carousel":
      return (
        <div className="w-full h-48 bg-gray-200 rounded-md animate-pulse mb-4" />
      );
    default:
      return null;
  }
};

export default function ClientPage({ categories }: any) {
  const [selectedCategory, setSelectedCategory] = useState<any>(null);
  const [search, setSearch] = useState("");

  // useEffect(() => {
  //   if (categories.length > 0) {
  //     setSelectedCategory(categories[0]);
  //   }
  // }, [categories]);

  useEffect(() => {
    const firstCategory = categories.find((c: any) => c.type === "category");

    if (firstCategory) {
      setSelectedCategory(firstCategory);
    }
  }, [categories]);

  const normalCategories = categories.filter((c: any) => c.type === "category");
  const featuredBlogs = normalCategories.flatMap((category: any) =>
    category.blogs.filter((blog: any) => blog.isFeatured),
  );

  return (
    <>
      <div className="max-w-[80%] mx-auto  min-h-screen ">
        <div className="mb-8 mt-10">
          <h1 className="text-4xl font-bold">Cybrom Blogs</h1>

          <p className="text-gray-600 mt-2">
            Insights, tutorials, career guidance, and technology updates.
          </p>
        </div>
        <h2 className="sr-only">Blog categories and listings</h2>

        {/* Categories Carousel (Skeleton if loading) */}
        <div className="">
          {categories.length === 0 ? (
            <SkeletonLoader type="carousel" />
          ) : (
            <CategoriesCarousel categories={categories} />
          )}
        </div>

        <h2 className="text-3xl font-bold mb-6">Explore Blogs</h2>

        {/* SEARCH BAR */}
        <div className="mb-6">
          <input
            placeholder="Search blogs..."
            className="border w-full px-4 py-2 rounded-md shadow-sm"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* <div className="grid grid-cols-1 lg:grid-cols-4 gap-6"> */}
        <div className="space-y-8">
          {/* LEFT CATEGORY TABS → 25% on large screens */}
          <div className="lg:col-span-1">
            {categories.length === 0 ? (
              <SkeletonLoader type="category" />
            ) : (
              // <CategoryTabsVertical
              //   categories={categories}
              //   selectedCategory={selectedCategory}
              //   setSelectedCategory={setSelectedCategory}
              // />
              // <CategoryTabsVertical
              //   categories={normalCategories}
              //   selectedCategory={selectedCategory}
              //   setSelectedCategory={setSelectedCategory}
              // />
              ""
            )}
            {/* {featuredBlogs.length > 0 && (
              <section className="mb-12">
                <h2 className="text-3xl font-bold mb-6">Featured Articles</h2>

                <BlogList blogs={featuredBlogs} search="" />
              </section>
            )} */}

            <div className="flex flex-wrap gap-3">
              {normalCategories.map((cat: any) => (
                <button
                  key={cat._id}
                  onClick={() => setSelectedCategory(cat)}
                  className={`
        px-4 py-2 rounded-full border
        ${
          selectedCategory?._id === cat._id ? "bg-black text-white" : "bg-white"
        }
      `}
                >
                  {cat.categoryName}
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT BLOG LIST → 75% on large screens */}
          <div className="lg:col-span-3 space-y-10">
            {selectedCategory === null ? (
              <SkeletonLoader type="blog" />
            ) : (
              <BlogList blogs={selectedCategory?.blogs || []} search={search} />
            )}
          </div>
        </div>
      </div>

      {/* COURSES SECTION */}
      <div className="max-w-7xl mx-auto p-6">
        <BlogCourse />
      </div>

      <Contactblog />
    </>
  );
}
