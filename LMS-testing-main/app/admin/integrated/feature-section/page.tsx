"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import FeatureTable, { type FeatureDoc } from "@/components/integrated/Feature/FeatureTable";
import { toast } from "sonner";

const FeatureSectionPage = () => {
  const [features, setFeatures] = useState<FeatureDoc[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFeatures = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/integrated/feature-section");
      const data = await res.json();

      if (!res.ok) {
        const msg = typeof data?.error === "string" ? data.error : "Could not load feature sections";
        toast.error(msg);
        setFeatures([]);
        return;
      }

      setFeatures(Array.isArray(data) ? data : []);
    } catch {
      toast.error("Network error while loading sections");
      setFeatures([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchFeatures();
  }, [fetchFeatures]);

  const handleDelete = async (id: string) => {
    try {
      const res = await fetch(`/api/integrated/feature-section/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        toast.error(typeof err?.error === "string" ? err.error : "Delete failed");
        return;
      }
      fetchFeatures();
    } catch {
      toast.error("Delete request failed");
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">Feature sections</h1>
          <p className="text-sm text-muted-foreground">
            Cards shown on integrated program pages — drag rows to reorder, then save order.
          </p>
        </div>
        <Button type="button" className="shrink-0" asChild>
          <Link href="/admin/integrated/feature-section/create">+ Create section</Link>
        </Button>
      </div>

      <Card className="overflow-hidden border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/40 space-y-1">
          <CardTitle className="text-lg">All feature rows</CardTitle>
          <CardDescription>
            {loading
              ? "Loading…"
              : `${features.length} section record${features.length === 1 ? "" : "s"} in the database`}
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          {loading ? (
            <div className="rounded-lg border border-dashed border-border/80 bg-muted/20 px-6 py-12 text-center text-sm text-muted-foreground">
              Loading feature data…
            </div>
          ) : (
            <FeatureTable features={features} onDelete={handleDelete} />
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default FeatureSectionPage;
