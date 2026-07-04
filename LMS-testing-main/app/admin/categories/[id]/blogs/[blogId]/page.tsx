import BlogForm from "@/components/blogs/BlogForm";
import { connectDB } from "@/lib/db";
import Category from "@/models/Category";

// Define the correct types for params
export interface PageProps {
  params: Promise<{ id: string; blogId: string }>;
}

export default async function EditBlogPage({ params }: PageProps) {
  const { id, blogId } = await params;

  // Connect to the database
  await connectDB();

  // Fetch the category based on the id
  const category = await Category.findById(id);
  if (!category) return <div>Category not found</div>;

  // Fetch the blog post based on the blogId
  const blog = category.blogs.id(blogId) || null;
  if (!blog) return <div>Blog not found</div>;

  // Return the BlogForm component with the blog data
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Edit Blog</h1>
  <BlogForm categoryId={id} initialData={JSON.parse(JSON.stringify(blog))} />
    </div>
  );
}
