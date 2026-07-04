"use client";

import { ColumnDef } from "@tanstack/react-table";
import { Program } from "@/types/program";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Eye, Pencil, Trash2 } from "lucide-react";

type ProgramWithDelete = Program & {
  _delete?: () => void;
  _openDetails?: () => void;
};


export const programColumns: ColumnDef<ProgramWithDelete>[] = [
  {
    accessorKey: "title",
    header: "Program",
    meta: {
      headerClassName: "min-w-[8.5rem] max-w-[14rem]",
      cellClassName: "min-w-[8.5rem] max-w-[14rem] align-middle whitespace-normal",
    },
    cell: ({ row }) => {
      const title = row.getValue("title") as string | undefined;
      const description = row.original.description;
      return (
        <div className="min-w-0 space-y-0.5">
          <p className="truncate text-sm font-medium leading-tight text-foreground" title={title}>
            {title || "—"}
          </p>
          {description ? (
            <p
              className="line-clamp-1 text-[10px] leading-tight text-muted-foreground md:hidden"
              title={description.length > 80 ? `${description.slice(0, 80)}…` : description}
            >
              {description.length > 56 ? `${description.slice(0, 56).trimEnd()}…` : description}
            </p>
          ) : null}
        </div>
      );
    },
  },
  {
    accessorKey: "slug",
    header: "Slug",
    meta: {
      headerClassName: "w-[14%] max-w-[6.5rem]",
      cellClassName: "w-[14%] max-w-[6.5rem] align-middle",
    },
    cell: ({ row }) => {
      const slug = row.getValue("slug") as string | undefined;
      if (!slug) return <span className="text-muted-foreground">—</span>;
      return (
        <code
          className="block truncate rounded border border-border/60 bg-muted/50 px-1 py-0.5 font-mono text-[10px] text-muted-foreground"
          title={slug}
        >
          {slug}
        </code>
      );
    },
  },
  {
    accessorKey: "description",
    header: "Notes",
    meta: {
      headerClassName: "min-w-[7rem] max-w-[10rem]",
      cellClassName: "min-w-[7rem] max-w-[10rem] align-middle whitespace-normal",
    },
    cell: ({ row }) => {
      const description = row.getValue("description") as string | undefined;
      if (!description) return <span className="text-muted-foreground">—</span>;
      const maxLength = 56;
      let truncated = description;
      if (description.length > maxLength) {
        truncated = description.slice(0, maxLength);
        const lastSpace = truncated.lastIndexOf(" ");
        if (lastSpace > 0) truncated = truncated.slice(0, lastSpace);
        truncated += "…";
      }
      return (
        <p
          className="line-clamp-2 text-[11px] leading-snug text-muted-foreground"
          title={description}
        >
          {truncated}
        </p>
      );
    },
  },
  {
    accessorKey: "subprograms",
    header: "Subs",
    meta: {
      headerClassName: "w-14 min-w-[3.5rem] text-center px-1",
      cellClassName: "w-14 min-w-[3.5rem] text-center align-middle tabular-nums text-muted-foreground",
    },
    cell: ({ row }) => {
      const count = row.original.subprograms?.length ?? 0;
      return <span className="text-xs">{count}</span>;
    },
  },
  {
    id: "actions",
    header: "Actions",
    enableSorting: false,
    meta: {
      headerClassName: "min-w-[8.25rem] w-[8.25rem] text-right pr-2",
      cellClassName: "min-w-[8.25rem] w-[8.25rem] text-right align-middle pr-1",
    },
    cell: ({ row }) => {
      const item = row.original;
      return (
        <div className="flex items-center justify-end gap-0.5">
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 shrink-0"
            title="View all details"
            aria-label="View all details"
            onClick={() => item._openDetails?.()}
          >
            <Eye className="h-3.5 w-3.5" />
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0" asChild>
            <Link href={`/admin/programs/${item.slug}/edit`} title="Edit program" aria-label="Edit program">
              <Pencil className="h-3.5 w-3.5" />
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-7 w-7 shrink-0 text-destructive hover:bg-destructive/10 hover:text-destructive"
            title="Delete program"
            aria-label="Delete program"
            onClick={() => item._delete?.()}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </Button>
        </div>
      );
    },
  },
];
