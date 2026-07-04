"use client";

import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import CourseTable, {
  type CourseTableItem,
} from "@/components/CourseOverview/CourseTable";
import { cn } from "@/lib/utils";
import {
  AlertCircle,
  Layers,
  Plus,
  RefreshCw,
  Sparkles,
} from "lucide-react";

export default function CourseOverViewUiPage() {
  const [data, setData] = useState<CourseTableItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCourses = useCallback(async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await axios.get("/api/courseschema");
      const raw = Array.isArray(res.data) ? res.data : [];
      const mapped: CourseTableItem[] = raw.map((c: Record<string, unknown>) => {
        const prog = c.program as { title?: string } | string | undefined;
        const programTitle =
          prog && typeof prog === "object" && prog.title != null
            ? String(prog.title)
            : "—";
        return {
          _id: String(c._id),
          title: String(c.title ?? ""),
          programTitle,
          type: String(c.type ?? "—"),
          duration: c.duration as CourseTableItem["duration"],
        };
      });
      setData(mapped);
    } catch (err: unknown) {
      const message =
        err && typeof err === "object" && "message" in err
          ? String((err as { message: string }).message)
          : "Failed to load courses";
      setError(message);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  return (
    <div className="min-w-0 space-y-8 p-4 pb-12 md:p-6">
      <div
        className={cn(
          "relative overflow-hidden rounded-2xl border border-border/60 bg-gradient-to-br from-primary/5 via-card to-card shadow-sm"
        )}
      >
        <div
          className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-sky-500/15 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-20 -left-12 h-48 w-48 rounded-full bg-primary/10 blur-3xl"
          aria-hidden
        />

        <div className="relative flex flex-col gap-6 p-6 md:flex-row md:items-start md:justify-between md:p-8">
          <div className="max-w-2xl space-y-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1 rounded-full bg-secondary px-2 py-0.5 font-medium text-secondary-foreground">
                <Sparkles className="h-3 w-3" />
                Course overview
              </span>
              <span>Admin · UI preview list</span>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Layers className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
                  Course schemas
                </h1>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground md:text-base">
                  Every row is a course overview configuration (type, duration blocks,
                  linked program). Edit or delete from the table; create a new schema
                  when you need another course type.
                </p>
              </div>
            </div>
          </div>

          <Card className="w-full shrink-0 border-border/80 bg-background/85 shadow-none backdrop-blur-sm md:max-w-[280px]">
            <CardHeader className="pb-2 pt-4">
              <CardTitle className="text-sm font-medium">Actions</CardTitle>
              <CardDescription>
                {loading ? "Loading…" : `${data.length} course${data.length === 1 ? "" : "s"}`}
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-2 pb-4 pt-0">
              <Button asChild className="w-full gap-2">
                <Link href="/admin/course-over-view/create">
                  <Plus className="h-4 w-4" />
                  Create course
                </Link>
              </Button>
              <Button
                type="button"
                variant="outline"
                className="w-full gap-2"
                onClick={() => fetchCourses()}
                disabled={loading}
              >
                <RefreshCw
                  className={cn("h-4 w-4", loading && "animate-spin")}
                />
                Refresh
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {loading ? (
        <div className="space-y-4">
          <Skeleton className="h-10 w-full max-w-md rounded-lg" />
          <Skeleton className="h-[280px] w-full rounded-xl" />
        </div>
      ) : error ? (
        <Card className="border-destructive/40 bg-destructive/5">
          <CardHeader className="flex flex-row items-start gap-3 space-y-0">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
            <div className="space-y-2">
              <CardTitle className="text-base text-destructive">
                Could not load courses
              </CardTitle>
              <CardDescription className="text-destructive/90">
                {error}
              </CardDescription>
              <Button size="sm" variant="outline" onClick={() => fetchCourses()}>
                Try again
              </Button>
            </div>
          </CardHeader>
        </Card>
      ) : data.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center gap-3 py-14 text-center">
            <div className="rounded-full bg-muted p-4">
              <Layers className="h-10 w-10 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <p className="font-medium">No course schemas yet</p>
              <p className="max-w-sm text-sm text-muted-foreground">
                Create your first course overview to attach duration, overview sections,
                benefits, and tools.
              </p>
            </div>
            <Button asChild>
              <Link href="/admin/course-over-view/create">
                <Plus className="mr-2 h-4 w-4" />
                Create course
              </Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          <div>
            <h2 className="text-lg font-semibold tracking-tight">All courses</h2>
            <p className="text-sm text-muted-foreground">
              Filter with search, sort columns, and use row actions to edit or remove.
            </p>
          </div>
          <CourseTable data={data} onRefresh={fetchCourses} />
        </div>
      )}
    </div>
  );
}
