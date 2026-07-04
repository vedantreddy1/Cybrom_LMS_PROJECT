import React from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Eye } from "lucide-react";

interface BlogCardProps {
  blog: any;
}

export default function BlogCard({ blog }: BlogCardProps) {
  // const truncatedDescription =
  //   blog.description.length > 20
  //     ? blog.description.slice(0, 20) + "..."
  //     : // : blog.description;
  const summary = blog.excerpt || blog.description;
  return (
    <Link href={`/blogs/${blog.slug}`} className=" h-[500px]"> 
      <Card
        className="
          shadow-md hover:shadow-xl transition 
          flex flex-col justify-between h-full cursor-pointer
        "
      >
        {/* remving block from className of Link  */}
        <div className="flex flex-col flex-1">
          {/* Header */}
          {/* <CardHeader>
            <p>{blog.categoryName}</p>
            <CardTitle className="line-clamp-2">{blog.title}</CardTitle>
            <CardDescription>
              {new Date(blog.createdAt).toLocaleDateString()} • {blog.readTime}{" "}
              min read
            </CardDescription>
          </CardHeader> */}
          {/* <CardHeader>
            {blog.isFeatured && (
              <span className="text-xs font-medium text-blue-600">
                Featured
              </span>
            )}

            <CardTitle className="line-clamp-2">{blog.title}</CardTitle>

            <CardDescription>
              {new Date(blog.createdAt).toLocaleDateString()} • {blog.readTime}{" "}
              min read
            </CardDescription>
          </CardHeader> */}

          {/* Content */}
          {/* <CardContent className="flex flex-col m-1 flex-1 justify-between">
            <div>
              {blog.image && (
                <img
                  src={blog.image}
                  alt={blog.title}
                  title={blog.title}
                  className="w-full h-32 object-cover rounded-md mb-3"
                />
              )} */}

          {/* Clamp description to fixed number of lines */}
          {/* <p className="text-sm text-gray-700 line-clamp-3">{summary}</p>
              <p>{blog.author}</p>
            </div> */}

          {/* Read More at bottom */}
          {/* <div className="mt-2 inline-flex items-center gap-1 text-indigo-600 font-medium text-sm">
              <Eye className="w-4 h-4" /> Read More
            </div>
          </CardContent> */}
          <div className="relative h-52 overflow-hidden">
            <img
              src={blog.image || "/placeholder.jpg"}
              alt={blog.title}
              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
            />
          </div>
          <CardContent className="flex flex-col flex-1 p-4">
            {blog.isFeatured && (
              <span className="text-xs font-semibold text-red-500 mb-2">
                FEATURED
              </span>
            )}

            <h3 className="font-bold text-lg line-clamp-2 mb-2">
              {blog.title}
            </h3>

            <p className="text-sm text-gray-500 mb-3">
              {new Date(blog.date || blog.createdAt).toLocaleDateString()} •{" "}
              {blog.readTime} min read
            </p>

            <p className="text-sm text-gray-600 line-clamp-3 flex-1">
              {summary}
            </p>

            <div className="mt-4">
              <p className="text-sm font-medium text-gray-800">{blog.author}</p>

              <div className="mt-2 inline-flex items-center gap-1 text-indigo-600 text-sm">
                <Eye className="w-4 h-4" />
                Read More
              </div>
            </div>
          </CardContent>
        </div>
      </Card>
    </Link>
  );
}
