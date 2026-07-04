"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { cn } from "@/lib/utils";
import { Briefcase, Eye, Pencil, Trash2 } from "lucide-react";

export type CareerRow = {
  _id: string;
  title: string;
  description?: string;
  imageTop?: string;
  imageBottom?: string;
  createdAt?: string;
  updatedAt?: string;
};

function Thumbnail({ src, label }: { src?: string | null; label: string }) {
  if (!src?.trim()) {
    return (
      <div
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-dashed border-border bg-muted/50 text-[10px] text-muted-foreground"
        title={`No ${label} image`}
      >
        —
      </div>
    );
  }
  return (
    <div className="relative shrink-0" title={label}>
      <img
        src={src}
        alt=""
        className="h-12 w-12 rounded-md border border-border object-cover"
      />
      <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 rounded bg-background/90 px-1 text-[8px] font-medium text-muted-foreground shadow">
        {label}
      </span>
    </div>
  );
}

export default function CareersAdminPage() {
  const router = useRouter();
  const [careers, setCareers] = useState<CareerRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/homepage/careers", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) {
        toast.error("Could not load careers");
        setCareers([]);
        return;
      }
      setCareers(Array.isArray(json) ? json : []);
    } catch {
      toast.error("Network error");
      setCareers([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const runDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/homepage/careers/${deleteId}`, { method: "DELETE" });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        toast.error(typeof err?.error === "string" ? err.error : "Delete failed");
        return;
      }
      toast.success("Career card removed");
      setDeleteId(null);
      loadData();
    } catch {
      toast.error("Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  const columns = useMemo<ColumnDef<CareerRow>[]>(
    () => [
      {
        id: "images",
        header: "Images",
        enableSorting: false,
        meta: {
          headerClassName: "min-w-[7.5rem]",
          cellClassName: "align-middle",
        },
        cell: ({ row }) => (
          <div className="flex items-end gap-2">
            <Thumbnail src={row.original.imageTop} label="Top" />
            <Thumbnail src={row.original.imageBottom} label="Bot" />
          </div>
        ),
      },
      {
        accessorKey: "title",
        header: "Title",
        meta: {
          headerClassName: "min-w-[10rem]",
          cellClassName: "max-w-[16rem] align-top font-medium whitespace-normal",
        },
        cell: ({ row }) => (
          <span className="line-clamp-2 text-sm">{row.original.title || "—"}</span>
        ),
      },
      {
        accessorKey: "description",
        header: "Description",
        meta: {
          headerClassName: "min-w-[14rem]",
          cellClassName: "max-w-[22rem] align-top whitespace-normal text-muted-foreground",
        },
        cell: ({ row }) => (
          <span className="line-clamp-3 text-sm">
            {row.original.description?.trim() || "—"}
          </span>
        ),
      },
      {
        id: "actions",
        header: "Actions",
        enableSorting: false,
        meta: {
          headerClassName: "min-w-[11rem] text-right pr-2",
          cellClassName: "min-w-[11rem] text-right align-middle whitespace-nowrap",
        },
        cell: ({ row }) => {
          const id = row.original._id;
          return (
            <div className="flex flex-nowrap items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 shrink-0 gap-1"
                onClick={() => router.push(`/admin/homepage/careers/${id}/view`)}
              >
                <Eye className="size-3.5" />
                View
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 shrink-0 gap-1"
                onClick={() => router.push(`/admin/homepage/careers/${id}/edit`)}
              >
                <Pencil className="size-3.5" />
                Edit
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="h-8 shrink-0 gap-1"
                onClick={() => setDeleteId(id)}
              >
                <Trash2 className="size-3.5" />
                Delete
              </Button>
            </div>
          );
        },
      },
    ],
    [router]
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-muted/40">
            <Briefcase className="size-5 text-primary" aria-hidden />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight">Homepage careers</h1>
            <p className="text-sm text-muted-foreground">
              Cards with top/bottom images, title, and description. Data loads from your local API.
            </p>
          </div>
        </div>
        <Button type="button" className="shrink-0" asChild>
          <Link href="/admin/homepage/careers/create">+ Create career card</Link>
        </Button>
      </div>

      <Card className="overflow-hidden border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/40 space-y-1">
          <CardTitle className="text-lg">All career cards</CardTitle>
          <CardDescription>
            {loading
              ? "Loading…"
              : `${careers.length} record${careers.length === 1 ? "" : "s"} · search and sort below`}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {!loading && careers.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border/80 bg-muted/15 px-6 py-14 text-center">
              <p className="font-medium text-foreground">No career cards yet</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                Create a card with title, description, and top/bottom images. They power the homepage careers section.
              </p>
              <Button type="button" className="mt-6" asChild>
                <Link href="/admin/homepage/careers/create">Create career card</Link>
              </Button>
            </div>
          ) : (
            <DataTable
              columns={columns}
              data={careers}
              loading={loading}
              compact
              tableMinWidthClassName="w-full min-w-[720px]"
              tableCardClassName={cn("rounded-lg border-0 shadow-none")}
            />
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && !deleting && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this career card?</AlertDialogTitle>
            <AlertDialogDescription>
              This cannot be undone. The gallery image on Cloudinary may also be removed by the server.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <Button
              type="button"
              variant="destructive"
              disabled={deleting}
              onClick={() => runDelete()}
            >
              {deleting ? "Deleting…" : "Delete"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
