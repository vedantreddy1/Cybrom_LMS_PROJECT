import Link from "next/link";
import { Button } from "@/components/ui/button";
import CategoryDataTable from "@/components/categories/CategoryDataTable";

export default function CategoriesPage() {
  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Categories</h2>
        <Link href="/admin/categories/create">
          <Button>Create Category</Button>
        </Link>
      </div>
      <CategoryDataTable />
    </div>
  );
}
