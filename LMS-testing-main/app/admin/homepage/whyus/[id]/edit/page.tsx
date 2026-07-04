"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import WhyUsForm, { type WhyUsPayload } from "@/app/admin/homepage/whyus/components/WhyusForm";
import { toast } from "sonner";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function UpdateWhyUsPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [initialData, setInitialData] = useState<Record<string, unknown> | null>(null);

  const fetchData = useCallback(async () => {
    if (!id) {
      setLoadError("Missing id");
      setLoading(false);
      return;
    }
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch(`/api/homepage/whyus/${id}`, { cache: "no-store" });
      const json = await res.json();
      if (!res.ok || !json?.data) {
        setLoadError(
          typeof json?.message === "string" ? json.message : "Could not load this section"
        );
        setInitialData(null);
        return;
      }
      setInitialData(json.data as Record<string, unknown>);
    } catch {
      setLoadError("Network error");
      setInitialData(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleUpdate = async (updatedData: WhyUsPayload) => {
    try {
      const res = await fetch(`/api/homepage/whyus/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedData),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(typeof json?.message === "string" ? json.message : "Update failed");
        return;
      }
      toast.success(json?.message || "Why Us updated");
      router.push("/admin/homepage/whyus");
    } catch {
      toast.error("Network error");
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl space-y-8 p-4 sm:p-6">
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (loadError || !initialData) {
    return (
      <div className="mx-auto max-w-lg p-6">
        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-lg">Could not load editor</CardTitle>
            <CardDescription>{loadError}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" asChild>
              <Link href="/admin/homepage/whyus">Back to list</Link>
            </Button>
            <Button type="button" variant="secondary" onClick={() => fetchData()}>
              Retry
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <WhyUsForm
      mode="edit"
      initialData={initialData}
      onSubmit={handleUpdate}
      recordId={id}
    />
  );
}
