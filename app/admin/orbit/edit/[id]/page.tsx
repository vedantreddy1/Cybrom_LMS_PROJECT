"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import OrbitContentForm, {
  type OrbitFormPayload,
} from "@/components/admin/orbit/OrbitContentForm";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type OrbitDoc = {
  _id: string;
  headingTitle: string;
  highlightWord?: string;
  students: { name: string; image: string }[];
};

export default function OrbitEditPage() {
  const router = useRouter();
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : Array.isArray(params?.id) ? params.id[0] : "";

  const [doc, setDoc] = useState<OrbitDoc | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const fetchDoc = useCallback(async () => {
    if (!id) {
      setLoadError("Missing id");
      setLoading(false);
      return;
    }
    setLoading(true);
    setLoadError(null);
    try {
      const res = await fetch(`/api/orbit/${id}`);
      const data = await res.json();
      if (!res.ok || data?.error || !data?._id) {
        setLoadError(
          typeof data?.error === "string" ? data.error : "Could not load section"
        );
        setDoc(null);
        return;
      }
      setDoc(data as OrbitDoc);
    } catch {
      setLoadError("Network error");
      setDoc(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDoc();
  }, [fetchDoc]);

  const handleSubmit = async (data: OrbitFormPayload) => {
    if (!id) return;
    try {
      const res = await fetch(`/api/orbit/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        toast.error("Could not save changes");
        return;
      }
      toast.success("Changes saved");
      router.push("/admin/orbit");
    } catch {
      toast.error("Network error — try again");
    }
  };

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl space-y-6 p-4 sm:p-6">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-4 w-full max-w-lg" />
        <Skeleton className="h-32 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (loadError || !doc) {
    return (
      <div className="mx-auto max-w-4xl p-4 sm:p-6">
        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-lg">Section not found</CardTitle>
            <CardDescription>{loadError || "This orbit section does not exist."}</CardDescription>
          </CardHeader>
          <CardContent>
            <Button type="button" variant="outline" asChild>
              <Link href="/admin/orbit">Back to list</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8 p-4 pb-16 sm:p-6">
      <div className="space-y-3 border-b border-border/80 pb-6">
        <Button type="button" variant="ghost" size="sm" className="-ml-2 w-fit gap-1 text-muted-foreground" asChild>
          <Link href="/admin/orbit">
            <ArrowLeft className="size-4" />
            Back to list
          </Link>
        </Button>
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">Edit orbit section</h1>
          <p className="text-sm text-muted-foreground">
            Document{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">{id}</code>
          </p>
        </div>
      </div>

      <OrbitContentForm
        mode="edit"
        initialHeading={doc.headingTitle}
        initialHighlight={doc.highlightWord ?? ""}
        initialStudents={doc.students}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
