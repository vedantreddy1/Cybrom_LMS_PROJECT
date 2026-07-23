"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";

export type CourseOverviewApiRow = {
  _id: string;
  slug?: string;
  title: string;
  subHeading?: string;
  items?: { heading?: string; content: string }[];
  imageUrls?: string[];
  createdAt?: string;
  updatedAt?: string;
};

function formatDate(iso?: string) {
  if (!iso) return "—";
  try {
    return new Intl.DateTimeFormat(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return "—";
  }
}

export default function CourseOverviewTable({ data }: { data: CourseOverviewApiRow[] }) {
  const router = useRouter();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const rows = Array.isArray(data) ? data : [];

  const deleteTarget = useMemo(
    () => rows.find((r) => r._id === deleteId),
    [rows, deleteId]
  );

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/firstpage/course-overview/${deleteId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        toast.error("Could not delete this overview");
        return;
      }
      toast.success("Course overview deleted");
      setDeleteId(null);
      router.refresh();
    } catch {
      toast.error("Network error");
    } finally {
      setDeleting(false);
    }
  };

  const columns = useMemo<ColumnDef<CourseOverviewApiRow>[]>(
    () => [
      {
        accessorKey: "slug",
        header: "Slug",
        meta: {
          headerClassName: "w-[18%] min-w-0 font-medium",
          cellClassName: "max-w-[12rem] align-top whitespace-normal break-words",
        },
        cell: ({ row }) => (
          <code className="text-[11px] text-muted-foreground">
            {row.original.slug?.trim() || "—"}
          </code>
        ),
      },
      {
        accessorKey: "title",
        header: "Title",
        meta: {
          headerClassName: "w-[26%] min-w-0",
          cellClassName: "align-top font-medium whitespace-normal break-words",
        },
        cell: ({ row }) => (
          <span className="line-clamp-2 text-sm">{row.original.title || "—"}</span>
        ),
      },
      {
        accessorKey: "subHeading",
        header: "Subtitle",
        meta: {
          headerClassName: "w-[22%] min-w-0",
          cellClassName: "align-top text-muted-foreground whitespace-normal break-words",
        },
        cell: ({ row }) => (
          <span className="line-clamp-2 text-sm">{row.original.subHeading?.trim() || "—"}</span>
        ),
      },
      {
        id: "itemsCount",
        header: "Blocks",
        accessorFn: (row) => row.items?.length ?? 0,
        meta: {
          headerClassName: "w-[6rem] text-center",
          cellClassName: "text-center align-middle",
        },
        cell: ({ row }) => (
          <Badge variant="secondary" className="tabular-nums">
            {row.original.items?.length ?? 0}
          </Badge>
        ),
      },
      {
        id: "images",
        header: "Img",
        accessorFn: (row) => row.imageUrls?.length ?? 0,
        meta: {
          headerClassName: "w-[4rem] text-center",
          cellClassName: "text-center align-middle",
        },
        cell: ({ row }) => (
          <span className="text-xs tabular-nums text-muted-foreground">
            {row.original.imageUrls?.length ?? 0}
          </span>
        ),
      },
      {
        id: "updated",
        header: "Updated",
        meta: {
          headerClassName: "w-[11rem] min-w-0",
          cellClassName: "text-xs text-muted-foreground",
        },
        cell: ({ row }) => (
          <span>{formatDate(row.original.updatedAt || row.original.createdAt)}</span>
        ),
      },
      {
        id: "actions",
        header: "",
        enableSorting: false,
        meta: {
          headerClassName: "w-[3rem] min-w-0 p-0 text-center",
          cellClassName: "w-[3rem] p-0.5 text-center align-middle",
        },
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="ghost" size="icon" className="h-8 w-8">
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem asChild>
                <Link
                  href={`/admin/firstPage/course-overviews/${row.original._id}`}
                  className="gap-2"
                >
                  <Pencil className="size-4" />
                  Edit
                </Link>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                className="gap-2"
                onClick={() => setDeleteId(row.original._id)}
              >
                <Trash2 className="size-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    []
  );

  return (
    <>
      <DataTable
        columns={columns}
        data={rows}
        compact
        tableMinWidthClassName="w-full table-fixed"
        tableCardClassName={cn("rounded-lg border-0 shadow-none")}
      />

      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && !deleting && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this overview?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes{" "}
              <strong className="text-foreground">
                {deleteTarget?.title || "this row"}
              </strong>
              . This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <Button
              type="button"
              variant="destructive"
              disabled={deleting}
              onClick={() => confirmDelete()}
            >
              {deleting ? "Deleting…" : "Delete"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
