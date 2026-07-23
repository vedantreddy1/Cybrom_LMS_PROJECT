"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import VideoSectionForm from "@/components/firstPage/video-sections/Form";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Clapperboard } from "lucide-react";

export default function EditVideoSection() {
  const { id } = useParams();
  const idStr = typeof id === "string" ? id : Array.isArray(id) ? id[0] : "";
  const [section, setSection] = useState<Record<string, unknown> | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!idStr) return;
    let cancelled = false;
    setError(null);
    setSection(null);

    (async () => {
      try {
        const res = await fetch(`/api/firstpage/video-sections/${idStr}`);
        if (!res.ok) {
          const msg =
            res.status === 404 ? "This section was not found." : "Could not load this section.";
          if (!cancelled) setError(msg);
          return;
        }
        const data = await res.json();
        if (!cancelled) {
          if (data && typeof data === "object" && data !== null && "_id" in data) {
            setSection(data as Record<string, unknown>);
          } else {
            setError("This section was not found.");
          }
        }
      } catch {
        if (!cancelled) setError("Network error. Try again.");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [idStr]);

  return (
    <div className="mx-auto min-h-screen w-full min-w-0 max-w-4xl space-y-6 p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <Button variant="ghost" size="sm" className="w-fit gap-2 text-muted-foreground" asChild>
          <Link href="/admin/firstPage/video-sections">
            <ArrowLeft className="size-4" />
            Back to list
          </Link>
        </Button>
      </div>

      <div className="flex gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-muted/40">
          <Clapperboard className="size-5 text-primary" aria-hidden />
        </div>
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">Edit video section</h1>
          <p className="text-sm text-muted-foreground">
            Update copy, media URLs, and thumbnail. Changes apply after you save.
          </p>
        </div>
      </div>

      {error ? (
        <div className="rounded-xl border border-destructive/30 bg-destructive/5 px-4 py-6 text-center text-sm">
          <p className="font-medium text-destructive">{error}</p>
          <Button asChild variant="outline" className="mt-4">
            <Link href="/admin/firstPage/video-sections">Return to list</Link>
          </Button>
        </div>
      ) : !section ? (
        <div className="space-y-4 rounded-xl border border-border/80 bg-card p-6">
          <Skeleton className="h-8 w-2/3 max-w-md" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-10 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-10 w-40" />
        </div>
      ) : (
        <VideoSectionForm initialData={section} isEdit />
      )}
    </div>
  );
}
