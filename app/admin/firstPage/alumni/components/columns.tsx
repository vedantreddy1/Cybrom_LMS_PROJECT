"use client";

import { ColumnDef } from "@tanstack/react-table";
import Image from "next/image";
import { Checkbox } from "@/components/ui/checkbox";
import ActionsCell from "./actionCell";
import { Badge } from "@/components/ui/badge";
import { LayoutGrid, Users } from "lucide-react";

/** Matches DB shape from `/api/alumni` GET */
export type AlumniAdminRow = {
  _id: string;
  heading?: string;
  image?: string;
  bgimage?: string;
  companylogo?: string[];
  alumni?: { logo?: string; title?: string; description?: string }[];
  buttontext?: string;
  buttonlink?: string;
};

export const alumniCustomColumnIds = [
  "heading",
  "image",
  "bgimage",
  "stories",
  "actions",
] as const;

function Thumb({
  src,
  label,
}: {
  src?: string | null;
  label: string;
}) {
  if (!src) {
    return (
      <span className="inline-flex min-h-[3rem] min-w-[3rem] items-center justify-center rounded-lg border border-dashed border-muted-foreground/25 bg-muted/40 text-[10px] text-muted-foreground">
        —
      </span>
    );
  }
  return (
    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-border/70 bg-muted shadow-sm">
      <Image
        src={src}
        alt={label}
        fill
        sizes="56px"
        className="object-cover"
        unoptimized={src.startsWith("http")}
      />
    </div>
  );
}

export const mydata = ({
  refreshData,
}: {
  refreshData: () => void;
}): ColumnDef<AlumniAdminRow>[] => [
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
    id: "heading",
    accessorKey: "heading",
    header: "Heading",
    cell: ({ row }) => (
      <span className="line-clamp-2 min-w-[10rem] max-w-[min(18rem,42vw)] font-medium leading-snug text-foreground">
        {row.original.heading || "—"}
      </span>
    ),
  },
  {
    id: "image",
    accessorKey: "image",
    header: "Hero image",
    cell: ({ row }) => (
      <Thumb src={row.original.image} label="Alumni section hero" />
    ),
  },
  {
    id: "bgimage",
    accessorKey: "bgimage",
    header: "Background",
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Thumb src={row.original.bgimage} label="Background" />
        <span className="sr-only">Background preview</span>
      </div>
    ),
  },
  {
    id: "stories",
    header: () => (
      <span className="inline-flex items-center gap-1.5">
        <Users className="h-3.5 w-3.5 opacity-60" aria-hidden />
        Stories
      </span>
    ),
    cell: ({ row }) => {
      const n = row.original.alumni?.length ?? 0;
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
    id: "logos",
    accessorFn: (row) => row.companylogo?.length ?? 0,
    header: () => (
      <span className="inline-flex items-center gap-1.5">
        <LayoutGrid className="h-3.5 w-3.5 opacity-60" aria-hidden />
        Logos
      </span>
    ),
    cell: ({ row }) => {
      const n = row.original.companylogo?.length ?? 0;
      return (
        <div className="flex justify-center sm:justify-start">
          <Badge variant="outline" className="tabular-nums font-medium">
            {n}
          </Badge>
        </div>
      );
    },
  },
  {
    id: "actions",
    header: () => (
      <span className="flex w-full justify-end pr-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Actions
      </span>
    ),
    cell: ({ row }) => (
      <div className="flex justify-end">
        <ActionsCell alumni={row.original} refreshData={refreshData} />
      </div>
    ),
  },
];
