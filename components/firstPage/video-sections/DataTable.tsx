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
import { ExternalLink, Film, MoreHorizontal, Pencil, Trash2 } from "lucide-react";

export type VideoSection = {
  _id: string;
  title: string;
  highlightWord?: string;
  subTitle: string;
  videoUrl: string;
  label: string;
  thumbnailUrl?: string;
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

export default function VideoSectionTable({ data }: { data: VideoSection[] }) {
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
      const res = await fetch(`/api/firstpage/video-sections/${deleteId}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        toast.error("Could not delete this section");
        return;
      }
      toast.success("Video section deleted");
      setDeleteId(null);
      router.refresh();
    } catch {
      toast.error("Network error");
    } finally {
      setDeleting(false);
    }
  };

  const columns = useMemo<ColumnDef<VideoSection>[]>(
    () => [
      {
        id: "thumb",
        header: "",
        enableSorting: false,
        meta: {
          headerClassName: "w-[4.5rem] min-w-0 p-1",
          cellClassName: "w-[4.5rem] p-1 align-middle",
        },
        cell: ({ row }) => {
          const url = row.original.thumbnailUrl?.trim();
          if (url) {
            return (
              <div className="relative h-12 w-16 overflow-hidden rounded-md border border-border bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element -- admin table; arbitrary CDN URLs */}
                <img src={url} alt="" className="h-full w-full object-cover" loading="lazy" />
              </div>
            );
          }
          return (
            <div className="flex h-12 w-16 items-center justify-center rounded-md border border-dashed border-border bg-muted/50">
              <Film className="size-5 text-muted-foreground" aria-hidden />
            </div>
          );
        },
      },
      {
        accessorKey: "title",
        header: "Title",
        meta: {
          headerClassName: "w-[22%] min-w-0 font-medium",
          cellClassName: "max-w-[14rem] align-top whitespace-normal break-words",
        },
        cell: ({ row }) => (
          <span className="line-clamp-2 text-sm font-medium">{row.original.title || "—"}</span>
        ),
      },
      {
        accessorKey: "subTitle",
        header: "Subtitle",
        meta: {
          headerClassName: "w-[22%] min-w-0",
          cellClassName: "max-w-[14rem] align-top text-muted-foreground whitespace-normal break-words",
        },
        cell: ({ row }) => (
          <span className="line-clamp-2 text-sm">{row.original.subTitle || "—"}</span>
        ),
      },
      {
        accessorKey: "label",
        header: "Label",
        meta: {
          headerClassName: "w-[10%] min-w-0",
          cellClassName: "align-middle",
        },
        cell: ({ row }) =>
          row.original.label ? (
            <Badge variant="secondary" className="font-normal">
              {row.original.label}
            </Badge>
          ) : (
            <span className="text-muted-foreground">—</span>
          ),
      },
      {
        id: "video",
        header: "Video",
        enableSorting: false,
        meta: {
          headerClassName: "w-[9rem] min-w-0",
          cellClassName: "align-middle whitespace-nowrap",
        },
        cell: ({ row }) => {
          const href = row.original.videoUrl?.trim();
          if (!href) return <span className="text-muted-foreground">—</span>;
          return (
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-primary underline-offset-4 hover:underline"
            >
              Open
              <ExternalLink className="size-3.5 shrink-0" />
            </a>
          );
        },
      },
      {
        id: "updated",
        header: "Updated",
        accessorFn: (row) => row.updatedAt || row.createdAt,
        meta: {
          headerClassName: "w-[11rem] min-w-0 text-muted-foreground",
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
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8"
                aria-label="Row actions"
              >
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem asChild>
                <Link
                  href={`/admin/firstPage/video-sections/edit/${row.original._id}`}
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
            <AlertDialogTitle>Delete this video section?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes{" "}
              <strong className="text-foreground">
                {deleteTarget?.title || "this section"}
              </strong>{" "}
              from the site. This cannot be undone.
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
