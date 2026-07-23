"use client";

import { useEffect, useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import Swal from "sweetalert2";
import { toast } from "sonner";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

type CurriculumRow = {
  curriculumName?: string;
  curriculumCode?: string;
  slug: string;
};

export default function CurriculumTable() {
  const [data, setData] = useState<CurriculumRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingSlug, setLoadingSlug] = useState<string | null>(null);
  const router = useRouter();

  const loadData = () => {
    setLoading(true);
    fetch("/api/integrated/curriculums")
      .then((res) => res.json())
      .then((json) => {
        setData(Array.isArray(json) ? json : []);
      })
      .catch((err) => {
        console.error("❌ Error loading data:", err);
        toast.error("Failed to fetch curriculums");
      })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (slug: string) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (!result.isConfirmed) {
      return;
    }

    setLoadingSlug(slug);

    try {
      const res = await fetch(`/api/integrated/curriculums/${slug}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        console.error("❌ Delete failed with status:", res.status);
        toast.error("Failed to delete the curriculum");
        setLoadingSlug(null);
        return;
      }

      toast.success("Curriculum deleted successfully");
      loadData();
    } catch (error) {
      toast.error("Something went wrong");
    } finally {
      setLoadingSlug(null);
    }
  };

  const columns: ColumnDef<CurriculumRow>[] = useMemo(
    () => [
      {
        accessorKey: "curriculumName",
        header: "Name",
        meta: {
          headerClassName: "min-w-[10rem]",
          cellClassName: "max-w-[18rem] align-top font-medium whitespace-normal",
        },
        cell: ({ row }) => (
          <span className="line-clamp-2 text-sm">{row.original.curriculumName ?? "—"}</span>
        ),
      },
      {
        accessorKey: "curriculumCode",
        header: "Code",
        meta: {
          headerClassName: "min-w-[6rem]",
          cellClassName: "align-top",
        },
        cell: ({ row }) => (
          <code className="rounded-md bg-muted/80 px-1.5 py-0.5 font-mono text-xs">
            {row.original.curriculumCode || "—"}
          </code>
        ),
      },
      {
        accessorKey: "slug",
        header: "Slug",
        meta: {
          headerClassName: "min-w-[8rem]",
          cellClassName: "max-w-[14rem] align-top whitespace-normal text-muted-foreground",
        },
        cell: ({ row }) => (
          <span className="line-clamp-1 font-mono text-xs">{row.original.slug}</span>
        ),
      },
      {
        id: "actions",
        header: "Actions",
        enableSorting: false,
        meta: {
          headerClassName: "min-w-[12rem] text-right pr-2",
          cellClassName: "min-w-[12rem] text-right align-middle whitespace-nowrap",
        },
        cell: ({ row }) => (
          <div className="flex flex-nowrap items-center justify-end gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="h-8 shrink-0 gap-1"
              onClick={() => {
                router.push(`/admin/integrated/curriculums/${row.original.slug}`);
              }}
            >
              <Pencil className="size-3.5" />
              Edit
            </Button>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              className="h-8 shrink-0 gap-1"
              disabled={loadingSlug === row.original.slug}
              onClick={() => handleDelete(row.original.slug)}
            >
              <Trash2 className="size-3.5" />
              {loadingSlug === row.original.slug ? "…" : "Delete"}
            </Button>
          </div>
        ),
      },
    ],
    [loadingSlug, router]
  );

  return (
    <Card className="overflow-hidden border-border/80 shadow-sm">
      <CardHeader className="border-b border-border bg-muted/40 space-y-1">
        <CardTitle className="text-lg">All curriculums</CardTitle>
        <CardDescription>
          {loading ? "Loading…" : `${data.length} curriculum${data.length === 1 ? "" : "s"} · search and columns below`}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-6">
        <DataTable
          columns={columns}
          data={data}
          loading={loading}
          compact
          tableMinWidthClassName="w-full min-w-[640px]"
          tableCardClassName={cn("rounded-lg border-0 shadow-none")}
        />
      </CardContent>
    </Card>
  );
}
