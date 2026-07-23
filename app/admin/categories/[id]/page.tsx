import CategoryForm from "@/components/categories/CategoryForm";
import { connectDB } from "@/lib/db";
import Category from "@/models/Category";
export interface PageProps {
  params: Promise<{ id: string }>;
}
// The function now automatically receives `params` from Next.js
export default async function EditCategoryPage({ params }: PageProps) {
  // Unwrap params promise
  const { id } = await params;

  // Connect to the database
  await connectDB();

  // Fetch the category data based on the `id` parameter
  const category = await Category.findById(id);

  // If the category is not found, display an error
  if (!category) {
    return <div>Category not found</div>;
  }

  // Return the form with the initial data (category data)
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Edit Category</h1>
      <CategoryForm initialData={JSON.parse(JSON.stringify(category))} />
    </div>
  );
}
