
"use client";

import { useEffect, useState } from "react";
import USPDataTable from "@/components/firstPage/usp/USPDataTable";
import { USPSection } from "@/types/usp";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function USPListPage() {
  const [data, setData] = useState<USPSection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/firstpage/usp")
      .then(res => res.json())
      .then(json => setData(json))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-center py-6">Loading...</p>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">USP Sections</h1>
        <Link href="/admin/firstPage/usp/create">
          <Button>Create New Section</Button>
        </Link>
      </div>
      <USPDataTable data={data} />
    </div>
  );
}
