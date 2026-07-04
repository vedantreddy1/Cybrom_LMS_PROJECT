"use client";

import Link from "next/link";
import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

export type OrbitListRow = {
  _id: string;
  headingTitle: string;
  students: { name: string; image: string }[];
  highlightWord?: string;
};

export function buildOrbitListColumns(
  onDeleteRequest: (id: string) => void
): ColumnDef<OrbitListRow>[] {
  return [
    {
      accessorKey: "headingTitle",
      header: "Heading",
      enableSorting: true,
      meta: {
        headerClassName: "min-w-[12rem]",
        cellClassName: "max-w-[20rem] align-top font-medium whitespace-normal",
      },
      cell: ({ row }) => (
        <span className="line-clamp-2 text-sm">{row.original.headingTitle}</span>
      ),
    },
    {
      id: "students",
      header: "Students",
      enableSorting: false,
      accessorFn: (row) => row.students?.length ?? 0,
      meta: {
        headerClassName: "min-w-[5rem] text-center",
        cellClassName: "text-center tabular-nums align-top",
      },
      cell: ({ row }) => row.original.students?.length ?? 0,
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      meta: {
        headerClassName: "min-w-[11rem] text-right pr-2",
        cellClassName: "min-w-[11rem] text-right align-middle whitespace-nowrap",
      },
      cell: ({ row }) => (
        <div className="flex flex-nowrap items-center justify-end gap-2">
          <Button type="button" size="sm" variant="outline" className="h-8 shrink-0 gap-1" asChild>
            <Link href={`/admin/orbit/edit/${row.original._id}`}>
              <Pencil className="size-3.5" />
              Edit
            </Link>
          </Button>
          <Button
            type="button"
            size="sm"
            variant="destructive"
            className="h-8 shrink-0 gap-1"
            onClick={() => onDeleteRequest(row.original._id)}
          >
            <Trash2 className="size-3.5" />
            Delete
          </Button>
        </div>
      ),
    },
  ];
}
