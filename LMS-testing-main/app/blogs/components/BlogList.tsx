import React from "react";
import BlogCard from "./BlogCard";

export default function BlogList({ blogs, search }: any) {
  const filteredBlogs = blogs.filter((b: any) =>
    // b.title.toLowerCase().includes(search.toLowerCase())
    {
      const query = search.toLowerCase();
      return (
        b.title?.toLowerCase().includes(query) ||
        b.excerpt?.toLowerCase().includes(query) ||
        b.description?.toLowerCase().includes(query)
      );
    },
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {filteredBlogs.length > 0 ? (
        filteredBlogs.map((blog: any) => (
          <BlogCard key={blog._id} blog={blog} />
        ))
      ) : (
        <p>No blogs found.</p>
      )}
    </div>
  );
}
