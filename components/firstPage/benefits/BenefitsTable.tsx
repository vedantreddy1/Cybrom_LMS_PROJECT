"use client";

import { ColumnDef } from "@tanstack/react-table";
import { BenefitSection } from "@/types/benefits";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Swal from "sweetalert2";

const columns: ColumnDef<BenefitSection>[] = [
  {
    accessorKey: "sectionName",
    header: "Section Name",
  },
 {
  accessorKey: "items",
  header: "Items Count",
  cell: ({ row }) => row.original.items?.length ?? 0, // fallback to 0
},
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => (
      <div className="flex gap-2">
        <Link href={`/admin/firstPage/benefits/${row.original._id}/edit`}>
          <Button variant="outline" size="sm">Edit</Button>
        </Link>
         <Button
        variant="destructive"
        size="sm"
        onClick={async () => {
          // confirm dialog
          const result = await Swal.fire({
            title: "Are you sure?",
            text: "This section will be permanently deleted!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!",
          });

          if (!result.isConfirmed) return;

          try {
            const res = await fetch(`/api/firstpage/benefits/${row.original._id}`, {
              method: "DELETE",
            });

            if (res.ok) {
              Swal.fire({
                title: "Deleted!",
                text: "Section has been deleted.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false,
              });
              // Optionally refetch your table data instead of reload:
              window.location.reload();
            } else {
              const err = await res.json();
              Swal.fire("Error", err.error || "Failed to delete", "error");
            }
          } catch (err) {
            Swal.fire("Error", "Error deleting section", "error");
          }
        }}
      >
        Delete
      </Button>
      </div>
    ),
  },
];

export default function BenefitsTable({ data }: { data: BenefitSection[] }) {
  return <DataTable columns={columns} data={data ?? []} />; // fallback to empty array
}
