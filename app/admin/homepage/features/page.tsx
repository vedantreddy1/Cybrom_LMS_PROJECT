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
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import {
  Eye,
  LayoutGrid,
  Pencil,
  Sparkles,
  Trash2,
} from "lucide-react";

type FeatureCard = {
  title?: string;
  description?: string;
  bgimage?: string;
  bgcolor?: string;
};

export type FeatureRow = {
  _id: string;
  title?: string;
  description?: string;
  cards?: FeatureCard[];
  createdAt?: string;
  updatedAt?: string;
};

export default function FeaturesAdminPage() {
  const router = useRouter();
  const [rows, setRows] = useState<FeatureRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/homepage/features", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) {
        toast.error("Could not load features");
        setRows([]);
        return;
      }
      const data = json?.data;
      setRows(Array.isArray(data) ? data : []);
    } catch {
      toast.error("Network error");
      setRows([]);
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
      const res = await fetch(`/api/homepage/features/${deleteId}`, {
        method: "DELETE",
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(
          typeof json?.message === "string" ? json.message : "Delete failed"
        );
        return;
      }
      toast.success("Feature section removed");
      setDeleteId(null);
      loadData();
    } catch {
      toast.error("Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  const hasExistingSection = rows.length >= 1;

  const columns = useMemo<ColumnDef<FeatureRow>[]>(
    () => [
      {
        accessorKey: "title",
        header: "Section title",
        meta: {
          headerClassName: "min-w-[10rem]",
          cellClassName: "max-w-[18rem] align-top font-medium whitespace-normal",
        },
        cell: ({ row }) => (
          <span className="line-clamp-2 text-sm">
            {row.original.title?.trim() || "—"}
          </span>
        ),
      },
      {
        id: "description",
        header: "Description",
        enableSorting: false,
        meta: {
          headerClassName: "min-w-[14rem]",
          cellClassName: "max-w-[24rem] align-top whitespace-normal",
        },
        cell: ({ row }) => (
          <span className="line-clamp-3 text-sm text-muted-foreground">
            {row.original.description?.trim() || "—"}
          </span>
        ),
      },
      {
        id: "cards",
        header: "Cards",
        enableSorting: false,
        meta: {
          headerClassName: "min-w-[12rem]",
          cellClassName: "max-w-[20rem] align-top",
        },
        cell: ({ row }) => {
          const cards = row.original.cards ?? [];
          const n = cards.length;
          const previews = cards.slice(0, 3).map((c, i) => (
            <Badge
              key={i}
              variant="secondary"
              className="max-w-[10rem] truncate font-normal"
              title={c.title}
            >
              {c.title?.trim() || `Card ${i + 1}`}
            </Badge>
          ));
          return (
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium tabular-nums text-muted-foreground">
                {n} card{n === 1 ? "" : "s"}
              </span>
              {n > 0 ? (
                <div className="flex flex-wrap gap-1.5">{previews}</div>
              ) : (
                <span className="text-xs text-muted-foreground">No cards</span>
              )}
              {n > 3 ? (
                <span className="text-xs text-muted-foreground">
                  +{n - 3} more
                </span>
              ) : null}
            </div>
          );
        },
      },
      {
        id: "actions",
        header: "Actions",
        enableSorting: false,
        meta: {
          headerClassName: "min-w-[11rem] text-right pr-2",
          cellClassName:
            "min-w-[11rem] text-right align-middle whitespace-nowrap",
        },
        cell: ({ row }) => {
          const fid = row.original._id;
          return (
            <div className="flex flex-nowrap items-center justify-end gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 shrink-0 gap-1"
                onClick={() =>
                  router.push(`/admin/homepage/features/${fid}/view`)
                }
              >
                <Eye className="size-3.5" />
                View
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-8 shrink-0 gap-1"
                onClick={() =>
                  router.push(`/admin/homepage/features/${fid}/edit`)
                }
              >
                <Pencil className="size-3.5" />
                Edit
              </Button>
              <Button
                type="button"
                variant="destructive"
                size="sm"
                className="h-8 shrink-0 gap-1"
                onClick={() => setDeleteId(fid)}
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
            <Sparkles className="size-5 text-primary" aria-hidden />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight">
              Homepage features
            </h1>
            <p className="text-sm text-muted-foreground">
              Feature grid section: headline, intro copy, and stacked cards with
              backgrounds.
            </p>
          </div>
        </div>
        <Button
          type="button"
          className="shrink-0"
          disabled={hasExistingSection}
          title={
            hasExistingSection
              ? "Only one features section is supported — edit or delete the existing one first."
              : undefined
          }
          asChild={!hasExistingSection}
        >
          {hasExistingSection ? (
            <span>Create section</span>
          ) : (
            <Link href="/admin/homepage/features/create">
              + Create features section
            </Link>
          )}
        </Button>
      </div>

      {hasExistingSection ? (
        <p className="rounded-lg border border-amber-500/25 bg-amber-500/[0.06] px-4 py-3 text-sm text-amber-950 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-100">
          <LayoutGrid className="mr-2 inline size-4 align-text-bottom" />
          One section is already configured. Remove it if you need to recreate from
          scratch, or use <strong className="font-medium">Edit</strong> to update
          copy and cards.
        </p>
      ) : null}

      <Card className="overflow-hidden border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/40 space-y-1">
          <CardTitle className="text-lg">All feature sections</CardTitle>
          <CardDescription>
            {loading
              ? "Loading…"
              : `${rows.length} record${rows.length === 1 ? "" : "s"} · search & columns below`}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {!loading && rows.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border/80 bg-muted/15 px-6 py-14 text-center">
              <p className="font-medium text-foreground">
                No features section yet
              </p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                Create the homepage features block: section title, description,
                and individual cards (titles, copy, background image/color).
              </p>
              <Button type="button" className="mt-6" asChild>
                <Link href="/admin/homepage/features/create">
                  Create features section
                </Link>
              </Button>
            </div>
          ) : (
            <DataTable
              columns={columns}
              data={rows}
              loading={loading}
              compact
              tableMinWidthClassName="w-full min-w-[760px]"
              tableCardClassName={cn("rounded-lg border-0 shadow-none")}
            />
          )}
        </CardContent>
      </Card>

      <AlertDialog
        open={!!deleteId}
        onOpenChange={(open) => !open && !deleting && setDeleteId(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this features section?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the document from the database. You can create a new
              section afterward.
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
