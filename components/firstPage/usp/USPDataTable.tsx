"use client";

import { ColumnDef } from "@tanstack/react-table";
import { USPSection } from "@/types/usp";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Trash2, Pencil } from "lucide-react";

const columns: ColumnDef<USPSection>[] = [
  { accessorKey: "name", header: "Section Name" },
  { accessorKey: "heading", header: "Heading" },
  { 
    accessorKey: "usps",
    header: "USP Items",
    cell: ({ row }) => row.original.usps?.length ?? 0
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <div className="flex gap-2">
        <Link href={`/admin/firstPage/usp/edit/${row.original._id}`}>
          <Button size="sm" variant="outline"><Pencil className="h-4 w-4" /></Button>
        </Link>
        <Button
          size="sm"
          variant="destructive"
          onClick={async () => {
            if (!confirm("Delete this section?")) return;
            const res = await fetch(`/api/firstpage/usp/${row.original._id}`, { method: "DELETE" });
            if (res.ok) location.reload();
          }}
        >
          <Trash2 className="h-4 w-4" />
        </Button>
      </div>
    )
  }
];

export default function USPDataTable({ data }: { data: USPSection[] }) {
  return <DataTable columns={columns} data={data ?? []} />;
}
