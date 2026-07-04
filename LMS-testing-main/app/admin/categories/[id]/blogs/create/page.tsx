import BlogForm from "@/components/blogs/BlogForm";

export interface PageProps {
  params: any; // Use 'any' here as you want
}

// export default function CreateBlogPage({ params }: PageProps) {
//   return (
//     <div className="flex justify-center items-center min-h-screen bg-gray-100 p-4">
//   <div className="w-full max-w-4xl">
//     <h2 className="text-2xl font-bold mb-4 text-center">Create Blog</h2>
//     <BlogForm categoryId={params.id} />
//   </div>
// </div>

//   );
// }
export default async function CreateBlogPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return <BlogForm categoryId={id} />;
}