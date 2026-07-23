import React from "react";

interface CategoryTabsVerticalProps {
  categories: any[];
  selectedCategory: any;
  setSelectedCategory: (cat: any) => void;
}

export default function CategoryList({
  categories,
  selectedCategory,
  setSelectedCategory,
}: CategoryTabsVerticalProps) {
  return (
    <>
      {/* Desktop View → Vertical List */}
      <div className="hidden md:block w-full bg-white p-4 rounded-xl shadow-sm border space-y-2 h-fit">
        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => setSelectedCategory(cat)}
            className={`w-full text-left px-3 py-2 rounded-md transition-all border
              ${
                selectedCategory?._id === cat._id
                  ? "bg-black text-white border-black"
                  : "bg-gray-50 text-gray-700 hover:bg-gray-100"
              }`}
          >
            {cat.categoryName}
            <span className="text-xs text-gray-400"> ({cat.blogs.length})</span>
          </button>
        ))}
      </div>

      {/* Mobile View → Horizontal Scroll Bar */}
      <div className="md:hidden w-full overflow-x-auto">
        <div className="flex space-x-3 py-2">
          {categories.map((cat) => (
            <button
              key={cat._id}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-md text-sm border transition-all 
                ${
                  selectedCategory?._id === cat._id
                    ? "bg-black text-white border-black"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
            >
              {cat.categoryName}{" "}
              <span className="text-xs text-gray-400">({cat.blogs.length})</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
}
