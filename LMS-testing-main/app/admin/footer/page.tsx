import FooterTable from "@/components/footer/FooterTable";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function FooterPage() {
  
  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Footer Management</h1>
        {/* Create Button */}
        <Link href="/admin/footer/create">
          <Button className="bg-blue-600 text-white hover:bg-blue-700">
            + Create Footer
          </Button>
        </Link>
      </div>

      <FooterTable />
    </div>
  );
}
