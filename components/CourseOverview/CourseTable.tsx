"use client";

import { useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { MoreHorizontal, Pencil, Trash2 } from "lucide-react";

export interface CourseTableItem {
  _id: string;
  title: string;
  programTitle?: string;
  /** Course type label (preferred). Some legacy maps use `typeTitle`. */
  type: string;
  typeTitle?: string;
  // programTitle?: string;
  subprogramTitle?: string;
  slug: string;
  duration?: {
    course: string;
    internship: string;
    total: string;
  };
  overview?: {
    title?: string;
    sections?: { heading?: string; description?: string }[];
  };
  projectsAndCases?: {
    title?: string;
    items?: { icon?: string; label?: string }[];
  };
  benefits?: {
    title?: string;
    items?: { icon?: string; label?: string }[];
  };
  toolsAndTechnologies?: {
    title?: string;
    items?: { name?: string; media?: string }[];
  };
}

export default function CourseTable({
  data,
  onRefresh,
}: {
  data: CourseTableItem[];
  onRefresh?: () => void | Promise<void>;
}) {
  const [rows, setRows] = useState<CourseTableItem[]>(data ?? []);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    setRows(data ?? []);
  }, [data]);

  const handleDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/courseschema/${deleteId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || "Failed to delete");
      }
      setRows((prev) => prev.filter((item) => item._id !== deleteId));
      toast.success("Course removed");
      setDeleteId(null);
      await onRefresh?.();
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Delete failed";
      toast.error(msg);
    } finally {
      setDeleting(false);
    }
  };

  const columns: ColumnDef<CourseTableItem>[] = [
    {
      accessorKey: "title",
      header: "Course title",
      meta: {
        headerClassName: "min-w-[12rem]",
        cellClassName: "font-medium text-foreground",
      },
      cell: ({ row }) => (
        <span className="line-clamp-2 max-w-[min(18rem,48vw)]">
          {row.original.title}
        </span>
      ),
    },
    {
      accessorKey: "programTitle",
      header: "Program",
      meta: {
        headerClassName: "min-w-[8rem]",
      },
      cell: ({ row }) => (
        <Badge variant="secondary" className="font-normal">
          {row.original.programTitle ?? "—"}
        </Badge>
      ),
    },
    {
      id: "type",
      accessorFn: (row) => row.type ?? row.typeTitle ?? "",
      header: "Type",
      meta: { headerClassName: "min-w-[8rem]" },
      cell: ({ row }) => (
        <code className="rounded-md bg-muted/80 px-2 py-1 font-mono text-[11px] text-muted-foreground">
          {row.original.type ?? row.original.typeTitle ?? "—"}
        </code>
      ),
    },
    {
      accessorKey: "duration",
      header: "Total duration",
      meta: { headerClassName: "min-w-[9rem]" },
      cell: ({ row }) => {
        const d = row.original.duration;
        const total =
          d && typeof d === "object" && "total" in d
            ? String(d.total ?? "")
            : "";
        return (
          <span className="tabular-nums text-muted-foreground">{total || "—"}</span>
        );
      },
    },
    {
      id: "actions",
      header: () => (
        <span className="flex w-full justify-end text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          Actions
        </span>
      ),
      meta: {
        cellClassName: "text-right",
      },
      cell: ({ row }) => (
        <div className="flex justify-end">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Course</DropdownMenuLabel>
              <DropdownMenuItem asChild>
                <Link href={`/admin/course-over-view/edit/${row.original._id}`}>
                  <Pencil className="mr-2 h-4 w-4" />
                  Edit
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem
                className="text-destructive focus:text-destructive"
                onClick={() => setDeleteId(row.original._id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      ),
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        data={rows}
        tableCardClassName="rounded-2xl border-border/70 shadow-md"
        tableMinWidthClassName="min-w-[720px]"
      />

      <AlertDialog
        open={!!deleteId}
        onOpenChange={(open) => {
          if (!open && !deleting) setDeleteId(null);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this course schema?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the course overview configuration from the database. You can
              recreate it later from “Create course”.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleting}
              onClick={(e) => {
                e.preventDefault();
                void handleDelete();
              }}
            >
              {deleting ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
