"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";

export type BentoRow = {
  _id: string;
  tabName: string;
  images: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export const columns = (
  onEdit: (row: BentoRow) => void,
  onDelete: (id: string) => void
): ColumnDef<BentoRow>[] => [
  {
    id: "sno",
    header: "S.No",
    enableSorting: false,
    meta: {
      headerClassName: "w-12 min-w-[2.75rem] text-center",
      cellClassName: "w-12 min-w-[2.75rem] text-center align-top text-muted-foreground tabular-nums",
    },
    cell: ({ row }) => row.index + 1,
  },
  {
    accessorKey: "tabName",
    header: "Tab name",
    meta: {
      headerClassName: "min-w-[10rem]",
      cellClassName: "max-w-[14rem] align-top font-medium whitespace-normal",
    },
    cell: ({ row }) => (
      <span className="line-clamp-2 text-sm">{row.original.tabName ?? "—"}</span>
    ),
  },
  {
    accessorKey: "images",
    header: "Images",
    meta: {
      headerClassName: "min-w-[5rem] text-center",
      cellClassName: "min-w-[5rem] text-center align-top tabular-nums",
    },
    cell: ({ row }) => row.original.images?.length ?? 0,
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
        <Button
          type="button"
          size="sm"
          variant="outline"
          className="h-8 shrink-0 gap-1"
          onClick={() => onEdit(row.original)}
        >
          <Pencil className="size-3.5" />
          Edit
        </Button>
        <Button
          type="button"
          size="sm"
          variant="destructive"
          className="h-8 shrink-0 gap-1"
          onClick={() => onDelete(row.original._id)}
        >
          <Trash2 className="size-3.5" />
          Delete
        </Button>
      </div>
    ),
  },
];
