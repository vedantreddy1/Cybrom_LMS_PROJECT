"use client";

import CourseForm from "@/components/CourseOverview/CourseSchemaForm";
import type { CourseFormValues } from "@/types/CourseFormValues";
import axios from "axios";
import { useRouter, useParams } from "next/navigation";
import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft } from "lucide-react";
export default function EditCoursePage() {
  const [courseData, setCourseData] = useState<Record<string, unknown> | null>(
    null
  );
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const params = useParams();
  const rawId = params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  const load = useCallback(async () => {
    if (!id) return;
    setError(null);
    try {
      const res = await axios.get(`/api/courseschema/${id}`);
      setCourseData(res.data);
    } catch {
      setError("Could not load this course. It may have been deleted.");
      setCourseData(null);
    }
  }, [id]);

  useEffect(() => {
    load();
  }, [load]);

  if (!id) {
    return (
      <div className="px-4 md:px-6">
        <div className="rounded-xl border border-destructive/40 bg-destructive/5 p-6 text-sm text-destructive">
          Invalid course ID.
        </div>
      </div>
    );
  }

  if (error && !courseData) {
    return (
      <div className="space-y-4 px-4 md:px-6">
        <Button variant="outline" size="sm" className="gap-2" asChild>
          <Link href="/admin/course-over-view/ui">
            <ArrowLeft className="h-4 w-4" />
            Back to list
          </Link>
        </Button>
        <div className="rounded-xl border border-destructive/40 bg-destructive/5 p-6 text-destructive">
          {error}
        </div>
      </div>
    );
  }

  if (!courseData) {
    return (
      <div className="space-y-6 px-4 md:px-6">
        <Skeleton className="h-28 w-full rounded-2xl" />
        <Skeleton className="h-12 w-full max-w-md rounded-lg" />
        <Skeleton className="h-64 w-full rounded-xl" />
        <Skeleton className="h-48 w-full rounded-xl" />
      </div>
    );
  }

  return (
    <div className="min-w-0 px-2 pb-20 sm:px-3">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" asChild>
            <Link href="/admin/course-over-view/ui" aria-label="Back to list">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-semibold leading-tight sm:text-base">
              Edit course
            </h1>
            <p className="truncate font-mono text-[10px] text-muted-foreground sm:text-[11px]">
              {id}
            </p>
          </div>
        </div>
        <Button variant="outline" size="sm" className="h-8 shrink-0 text-xs" asChild>
          <Link href="/admin/course-over-view/ui">List</Link>
        </Button>
      </div>

      <CourseForm
        mode="edit"
        dense
        initialData={courseData as unknown as Partial<CourseFormValues>}
        onSuccess={() => router.push("/admin/course-over-view/ui")}
      />
    </div>
  );
}
