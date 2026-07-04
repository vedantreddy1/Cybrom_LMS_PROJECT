import Link from "next/link";
import Image from "next/image";
import { apiUrl } from "@/lib/getBaseUrl";

interface EditorialBlogsProps {
  homepage?: boolean;
  programSlug?: string;
  subprogramSlug?: string;
  typeSlug?: string;
}

async function getBlogs({
  homepage,
  programSlug,
  subprogramSlug,
  typeSlug,
}: EditorialBlogsProps) {
  const params = new URLSearchParams();

  if (homepage) {
    params.append("homepage", "true");
  }

  if (programSlug) {
    params.append("programSlug", programSlug);
  }

  if (subprogramSlug) {
    params.append("subprogramSlug", subprogramSlug);
  }

  if (typeSlug) {
    params.append("typeSlug", typeSlug);
  }

  const res = await fetch(apiUrl(`/api/blog/editorial?${params.toString()}`), {
    cache: "no-store",
  });

  if (!res.ok) {
    return [];
  }

  return res.json();
}

export default async function EditorialBlogs(props: EditorialBlogsProps) {
  const blogs = await getBlogs(props);

  if (!blogs?.length) {
    return null;
  }


console.log("EDITORIAL PROPS", props);
console.log("EDITORIAL BLOGS", blogs);
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold">Related Articles</h2>

            <p className="text-gray-600 mt-2">
              Explore guides, roadmaps, career tips and industry insights.
            </p>
          </div>

          <Link href="/blogs" className="text-blue-600 font-medium">
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.slice(0, 6).map((blog: any) => (
            <Link
              key={blog._id}
              href={`/blogs/${blog.slug}`}
              className="group border rounded-xl overflow-hidden hover:shadow-lg transition"
            >
              <div className="relative h-56">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover group-hover:scale-105 transition"
                />
              </div>

              <div className="p-5">
                {blog.isFeatured && (
                  <span className="inline-block text-xs bg-yellow-100 text-yellow-800 px-2 py-1 rounded mb-3">
                    Featured
                  </span>
                )}

                <h3 className="font-semibold text-lg mb-2 line-clamp-2">
                  {blog.title}
                </h3>

                <p className="text-gray-600 text-sm line-clamp-3">
                  {blog.excerpt || blog.description}
                </p>

                <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
                  <span>{blog.author}</span>

                  <span>{blog.readTime || 1} min read</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
