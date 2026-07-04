"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import BentoModal from "@/components/integrated/bento/bento-modal";
import { DataTable } from "@/components/ui/data-table";
import { columns, type BentoRow } from "@/components/integrated/bento/columns";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export default function BentoPage() {
  const [data, setData] = useState<BentoRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [editData, setEditData] = useState<BentoRow | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/integrated/bento");
      if (!res.ok) throw new Error("Failed to fetch Bento data");
      const jsonData: BentoRow[] = await res.json();
      setData(jsonData);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const deleteBento = useCallback(
    async (id: string) => {
      try {
        await fetch(`/api/integrated/bento/${id}`, { method: "DELETE" });
        fetchData();
      } catch (err) {
        console.error(err);
      }
    },
    [fetchData]
  );

  const handleEdit = useCallback((row: BentoRow) => {
    setEditData(row);
    setOpen(true);
  }, []);

  const tableColumns = useMemo(
    () => columns(handleEdit, deleteBento),
    [handleEdit, deleteBento]
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">Bento section</h1>
          <p className="text-sm text-muted-foreground">Manage integrated program bento tabs and images.</p>
        </div>
        <Button
          type="button"
          className="shrink-0"
          onClick={() => {
            setEditData(null);
            setOpen(true);
          }}
        >
          + Create
        </Button>
      </div>

      <Card className="overflow-hidden border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/40 space-y-1">
          <CardTitle className="text-lg">All bento tabs</CardTitle>
          <CardDescription>
            {loading ? "Loading…" : `${data.length} tab${data.length === 1 ? "" : "s"} · scroll horizontally on small screens`}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <DataTable
            columns={tableColumns}
            data={data}
            loading={loading}
            compact
            tableMinWidthClassName="w-full min-w-[560px]"
            tableCardClassName={cn("rounded-lg border-0 shadow-none")}
          />
        </CardContent>
      </Card>

      <BentoModal open={open} setOpen={setOpen} initialData={editData} refresh={fetchData} />
    </div>
  );
}
