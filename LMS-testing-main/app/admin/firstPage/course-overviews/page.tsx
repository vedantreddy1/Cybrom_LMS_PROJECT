import { headers } from "next/headers";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import CourseOverviewTable from "@/components/firstPage/course-overviews/course-overviews-table";
import { BookOpen, Plus } from "lucide-react";

async function getData() {
  try {
    const hdrs = await headers();
    const host = hdrs.get("host") ?? "localhost:3000";
    const proto =
      hdrs.get("x-forwarded-proto") ??
      (process.env.NODE_ENV === "development" ? "http" : "https");
    const baseUrl = `${proto}://${host}`;

    const res = await fetch(`${baseUrl}/api/firstpage/course-overview`, {
      cache: "no-store",
    });

    if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);

    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch (error) {
    console.error("Error fetching course overviews:", error);
    return [];
  }
}

export default async function CourseOverviewsPage() {
  const courses = await getData();

  return (
    <div className="mx-auto min-h-screen w-full min-w-0 max-w-6xl space-y-8 p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-muted/40">
            <BookOpen className="size-5 text-primary" aria-hidden />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight">Course overviews</h1>
            <p className="text-sm text-muted-foreground">
              First-page course blocks with headings, copy, and images — edit any row below.
            </p>
          </div>
        </div>
        <Button asChild className="shrink-0 gap-2">
          <Link href="/admin/firstPage/course-overviews/create">
            <Plus className="size-4" />
            New overview
          </Link>
        </Button>
      </div>

      <Card className="border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/40 space-y-1">
          <CardTitle className="text-lg">All overviews</CardTitle>
          <CardDescription>
            {courses.length} {courses.length === 1 ? "row" : "rows"} · slug, title, and item counts
          </CardDescription>
        </CardHeader>
        <CardContent className="min-w-0 pt-4">
          {courses.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border/80 bg-muted/20 px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <BookOpen className="size-6 text-muted-foreground" />
              </div>
              <p className="font-medium text-foreground">No course overviews yet</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                Create an overview with program context, title, content blocks, and images.
              </p>
              <Button asChild className="mt-6 gap-2">
                <Link href="/admin/firstPage/course-overviews/create">
                  <Plus className="size-4" />
                  Create first overview
                </Link>
              </Button>
            </div>
          ) : (
            <CourseOverviewTable data={courses} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
