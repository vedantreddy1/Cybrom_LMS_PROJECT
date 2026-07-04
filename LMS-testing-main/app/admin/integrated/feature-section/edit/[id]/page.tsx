"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import FeatureForm from "@/components/integrated/Feature/FeatureForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type FeatureDoc = {
  _id?: string;
  items?: {
    titleText: string;
    subHeading: string;
    description: string;
    image: string;
  }[];
};

const EditFeaturePage = () => {
  const router = useRouter();
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : Array.isArray(params?.id) ? params.id[0] : "";

  const [feature, setFeature] = useState<FeatureDoc | null>(null);
  const [loadingDoc, setLoadingDoc] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const fetchFeature = useCallback(async () => {
    if (!id) {
      setLoadError("Missing section id");
      setLoadingDoc(false);
      return;
    }

    setLoadingDoc(true);
    setLoadError(null);

    try {
      const res = await fetch(`/api/integrated/feature-section/${id}`);
      const data = await res.json();

      if (!res.ok) {
        const msg = typeof data?.error === "string" ? data.error : "Could not load section";
        setLoadError(msg);
        setFeature(null);
        return;
      }

      setFeature(data);
    } catch {
      setLoadError("Network error");
      setFeature(null);
    } finally {
      setLoadingDoc(false);
    }
  }, [id]);

  useEffect(() => {
    fetchFeature();
  }, [fetchFeature]);

  const handleSubmit = async (data: { items: unknown[] }) => {
    if (!id) return;

    try {
      const res = await fetch(`/api/integrated/feature-section/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        const msg = typeof json?.error === "string" ? json.error : "Could not save changes";
        toast.error(msg);
        return;
      }

      toast.success("Changes saved");
      router.push("/admin/integrated/feature-section");
    } catch {
      toast.error("Network error — try again");
    }
  };

  if (loadingDoc) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-4 w-full max-w-xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
        <Skeleton className="h-40 w-full rounded-xl" />
      </div>
    );
  }

  if (loadError || !feature) {
    return (
      <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-lg">Could not open editor</CardTitle>
            <CardDescription>{loadError || "Section not found."}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button type="button" variant="outline" asChild>
              <Link href="/admin/integrated/feature-section">Back to list</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 pb-16 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-border/80 pb-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1">
          <Button type="button" variant="ghost" size="sm" className="-ml-2 w-fit gap-1 text-muted-foreground" asChild>
            <Link href="/admin/integrated/feature-section">
              <ArrowLeft className="size-4" />
              Back to list
            </Link>
          </Button>
          <h1 className="text-xl font-semibold tracking-tight">Edit feature section</h1>
          <p className="text-sm text-muted-foreground">
            Section id <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">{id}</code>
          </p>
        </div>
      </div>

      <FeatureForm initialData={feature} onSubmit={handleSubmit} mode="edit" />
    </div>
  );
};

export default EditFeaturePage;
