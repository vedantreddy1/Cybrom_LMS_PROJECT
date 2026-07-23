import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import VideoSectionTable from "@/components/firstPage/video-sections/DataTable";
import { Clapperboard, Plus } from "lucide-react";

async function getData() {
  try {
    const api = process.env.NEXT_PUBLIC_BASE_URL || "";
    const url = `${api}/api/firstpage/video-sections`;
    const res = await fetch(url, {
      cache: "no-store",
      next: { revalidate: 0 },
    });
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const json = await res.json();
    return Array.isArray(json) ? json : [];
  } catch (error) {
    console.error("Error fetching video sections:", error);
    return [];
  }
}

export default async function Page() {
  const data = await getData();

  return (
    <div className="mx-auto min-h-screen w-full min-w-0 max-w-6xl space-y-8 p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-muted/40">
            <Clapperboard className="size-5 text-primary" aria-hidden />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight">Video sections</h1>
            <p className="text-sm text-muted-foreground">
              Hero-style blocks with title, video, label, and thumbnail — manage all entries below.
            </p>
          </div>
        </div>
        <Button asChild className="shrink-0 gap-2">
          <Link href="/admin/firstPage/video-sections/create">
            <Plus className="size-4" />
            New section
          </Link>
        </Button>
      </div>

      <Card className="border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/40 space-y-1">
          <CardTitle className="text-lg">All sections</CardTitle>
          <CardDescription>
            {data.length} {data.length === 1 ? "row" : "rows"} · search and sort from the toolbar
          </CardDescription>
        </CardHeader>
        <CardContent className="min-w-0 pt-4">
          {data.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border/80 bg-muted/20 px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <Clapperboard className="size-6 text-muted-foreground" />
              </div>
              <p className="font-medium text-foreground">No video sections yet</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                Create a section with title, subtitle, video URL, label, and thumbnail.
              </p>
              <Button asChild className="mt-6 gap-2">
                <Link href="/admin/firstPage/video-sections/create">
                  <Plus className="size-4" />
                  Create first section
                </Link>
              </Button>
            </div>
          ) : (
            <VideoSectionTable data={data} />
          )}
        </CardContent>
      </Card>
    </div>
  );
}
