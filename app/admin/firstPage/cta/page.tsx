// app/dashboard/cta/page.tsx
import Link from "next/link";
import { Button } from "@/components/ui/button";
import CtaTable from "@/components/firstPage/cta/CtaTable";


export default function CtaListPage() {
  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Manage CTAs</h1>

       
      </div>

      <CtaTable />
    </div>
  );
}
