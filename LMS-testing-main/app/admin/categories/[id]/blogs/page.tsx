import Link from "next/link";
import { Button } from "@/components/ui/button";
import BlogDataTable from "@/components/blogs/BlogDataTable";

export interface PageProps {
  params: Promise<{id:string}>;  // Use 'any' here as you want
}

export default async function BlogsPage({ params }: PageProps) {

  const {id} = await params;

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Blogs</h2>
        <Link href={`/admin/categories/${id}/blogs/create`}>
          <Button>Create Blog</Button>
        </Link>
      </div>
      <BlogDataTable categoryId={id} />
    </div>
  );
}
