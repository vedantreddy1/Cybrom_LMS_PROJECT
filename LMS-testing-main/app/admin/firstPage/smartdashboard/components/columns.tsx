"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import ActionsCell from "./actionCell";
import { Badge } from "@/components/ui/badge";
import { LayoutGrid } from "lucide-react";

type Content = {
  title: string;
  description: string;
  image: File | null;
  imageUrl?: string;
};

export type SmartDashboardForm = {
  _id: string;
  slug: string;
  title: string;
  description: string;
  contents: Content[];
};

/** Column ids passed to DataTable `customRenderColumnIds` — keep in sync with cell renderers below. */
export const smartDashboardCustomColumnIds = ["title", "slug", "sections"] as const;

export const mydata = ({
  refreshData,
}: {
  refreshData: () => void;
}): ColumnDef<SmartDashboardForm>[] => [
  {
    id: "select",
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && "indeterminate")
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all rows"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  },

  {
    accessorKey: "title",
    id: "title",
    header: "Title",
    cell: ({ row }) => (
      <span className="line-clamp-2 min-w-[12rem] max-w-[min(20rem,40vw)] font-medium leading-snug text-foreground">
        {row.original.title}
      </span>
    ),
  },
  {
    accessorKey: "slug",
    id: "slug",
    header: "Slug",
    cell: ({ row }) => (
      <code className="inline-block max-w-[min(14rem,30vw)] truncate rounded-lg border border-border/70 bg-muted/60 px-2.5 py-1 font-mono text-[11px] leading-none text-muted-foreground">
        {row.original.slug}
      </code>
    ),
  },
  {
    id: "sections",
    header: () => (
      <span className="inline-flex items-center gap-1.5">
        <LayoutGrid className="h-3.5 w-3.5 opacity-60" aria-hidden />
        Sections
      </span>
    ),
    cell: ({ row }) => {
      const n = row.original.contents?.length ?? 0;
      return (
        <div className="flex justify-center sm:justify-start">
          <Badge
            variant="secondary"
            className="min-w-[2.25rem] justify-center tabular-nums font-semibold"
          >
            {n}
          </Badge>
        </div>
      );
    },
  },
  {
    accessorKey: "description",
    header: "Description",
  },
  {
    id: "actions",
    header: () => (
      <span className="flex w-full justify-end pr-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Actions
      </span>
    ),
    cell: ({ row }) => {
      const smartdashboard = row.original;
      return (
        <div className="flex justify-end">
          <ActionsCell smartdashboard={smartdashboard} refreshData={refreshData} />
        </div>
      );
    },
  },
];
