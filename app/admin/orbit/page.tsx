"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { buildOrbitListColumns, type OrbitListRow } from "@/components/admin/orbit/orbit-list-columns";
import { cn } from "@/lib/utils";
import { Orbit } from "lucide-react";

export default function OrbitAdminTable() {
  const [data, setData] = useState<OrbitListRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/orbit");
      const json = await res.json();
      if (!res.ok) {
        toast.error("Could not load orbit content");
        setData([]);
        return;
      }
      setData(Array.isArray(json) ? json : []);
    } catch {
      toast.error("Failed to load orbit content");
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/orbit/${deleteId}`, { method: "DELETE" });
      if (!res.ok && res.status !== 204) {
        toast.error("Delete failed");
        return;
      }
      toast.success("Deleted");
      setDeleteId(null);
      fetchData();
    } catch {
      toast.error("Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  const tableColumns = useMemo(
    () => buildOrbitListColumns((id) => setDeleteId(id)),
    []
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-muted/40">
            <Orbit className="size-5 text-primary" aria-hidden />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight">Orbit content</h1>
            <p className="text-sm text-muted-foreground">
              Manage homepage orbit sections: heading, highlight, and student portraits.
            </p>
          </div>
        </div>
        <Button type="button" className="shrink-0" asChild>
          <Link href="/admin/orbit/create">+ Create section</Link>
        </Button>
      </div>

      <Card className="overflow-hidden border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/40 space-y-1">
          <CardTitle className="text-lg">All orbit sections</CardTitle>
          <CardDescription>
            {loading
              ? "Loading…"
              : `${data.length} section${data.length === 1 ? "" : "s"} · search and sort columns below`}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {!loading && data.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border/80 bg-muted/15 px-6 py-14 text-center">
              <p className="font-medium text-foreground">No orbit sections yet</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                Create your first section with a heading and student cards for the animated orbit gallery.
              </p>
              <Button type="button" className="mt-6" asChild>
                <Link href="/admin/orbit/create">Create orbit section</Link>
              </Button>
            </div>
          ) : (
            <DataTable
              columns={tableColumns}
              data={data}
              loading={loading}
              compact
              tableMinWidthClassName="w-full min-w-[560px]"
              tableCardClassName={cn("rounded-lg border-0 shadow-none")}
            />
          )}
        </CardContent>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={(open) => !open && !deleting && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this section?</AlertDialogTitle>
            <AlertDialogDescription>
              This removes the orbit block from the database. You can recreate it later.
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
    </div>
  );
}
