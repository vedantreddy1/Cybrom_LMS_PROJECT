"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { getUploadedAssetUrl } from "@/lib/upload-response";
import { cn } from "@/lib/utils";
import {
  ArrowLeft,
  Eye,
  ImageIcon,
  Layers,
  Loader2,
  Palette,
  Pencil,
  Plus,
  Save,
  Sparkles,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";

type CardForm = {
  title: string;
  description: string;
  bgimage: string;
  bgcolor: string;
};

type FeaturesFormValues = {
  _id?: string;
  title: string;
  description: string;
  cards: CardForm[];
};

const emptyCard = (): CardForm => ({
  title: "",
  description: "",
  bgimage: "",
  bgcolor: "#6366f1",
});

export default function FeaturesEditPage() {
  const params = useParams();
  const id = typeof params?.id === "string" ? params.id : "";
  const router = useRouter();

  const [pageLoading, setPageLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingIndex, setUploadingIndex] = useState<number | null>(null);

  const form = useForm<FeaturesFormValues>({
    defaultValues: {
      title: "",
      description: "",
      cards: [emptyCard()],
    },
  });

  const { register, handleSubmit, control, reset, watch, setValue } = form;

  const { fields, append, remove } = useFieldArray({
    control,
    name: "cards",
  });

  const locked = saving || uploadingIndex !== null;

  const fetchData = useCallback(async () => {
    if (!id) {
      setLoadError("Missing id");
      setPageLoading(false);
      return;
    }
    setPageLoading(true);
    setLoadError(null);
    try {
      const res = await fetch(`/api/homepage/features/${id}`, { cache: "no-store" });
      const json = await res.json();
      if (!res.ok || !json?.data) {
        setLoadError(
          typeof json?.error === "string" ? json.error : "Could not load section"
        );
        return;
      }
      const d = json.data;
      const cardsRaw = Array.isArray(d.cards) ? d.cards : [];
      const cards: CardForm[] =
        cardsRaw.length > 0
          ? cardsRaw.map((c: Record<string, unknown>) => ({
              title: String(c.title ?? ""),
              description: String(c.description ?? ""),
              bgimage: String(c.bgimage ?? ""),
              bgcolor: typeof c.bgcolor === "string" && c.bgcolor ? c.bgcolor : "#6366f1",
            }))
          : [emptyCard()];

      reset({
        _id: String(d._id ?? id),
        title: String(d.title ?? ""),
        description: String(d.description ?? ""),
        cards,
      });
    } catch {
      setLoadError("Network error");
    } finally {
      setPageLoading(false);
    }
  }, [id, reset]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const uploadBgImage = async (index: number, file: File) => {
    setUploadingIndex(index);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(typeof data?.error === "string" ? data.error : "Upload failed");
      }
      const url = getUploadedAssetUrl(data);
      if (!url) throw new Error("Upload response missing URL");
      form.setValue(`cards.${index}.bgimage`, url);
      toast.success("Background image updated");
    } catch (e) {
      console.error(e);
      toast.error(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploadingIndex(null);
    }
  };

  const onSubmit = async (data: FeaturesFormValues) => {
    if (!id || locked) return;
    if (!data.title.trim()) {
      toast.error("Section title is required");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        title: data.title.trim(),
        description: data.description.trim(),
        cards: data.cards.map((c) => ({
          title: c.title.trim(),
          description: c.description.trim(),
          bgimage: c.bgimage.trim(),
          bgcolor: c.bgcolor.trim() || "#6366f1",
        })),
      };

      const res = await fetch(`/api/homepage/features/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(
          typeof json?.error === "string" ? json.error : "Could not save changes"
        );
        return;
      }
      toast.success(json?.message || "Features section saved");
      router.push("/admin/homepage/features");
    } catch {
      toast.error("Network error");
    } finally {
      setSaving(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="mx-auto max-w-5xl space-y-8 p-4 sm:p-6">
        <Skeleton className="h-10 w-72" />
        <Skeleton className="h-36 w-full rounded-xl" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="mx-auto max-w-lg p-6">
        <Card className="border-destructive/30 bg-destructive/5">
          <CardHeader>
            <CardTitle className="text-lg">Could not load editor</CardTitle>
            <CardDescription>{loadError}</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" asChild>
              <Link href="/admin/homepage/features">Back to list</Link>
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
    <div className="relative mx-auto max-w-5xl space-y-10 p-4 pb-20 sm:p-6">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-52 bg-gradient-to-b from-primary/[0.07] via-transparent to-transparent dark:from-primary/10"
        aria-hidden
      />

      <div className="flex flex-col gap-6 border-b border-border/80 pb-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 space-y-4">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="-ml-2 w-fit gap-2 text-muted-foreground"
            asChild
          >
            <Link href="/admin/homepage/features">
              <ArrowLeft className="size-4 shrink-0" />
              All features sections
            </Link>
          </Button>

          <div className="flex flex-wrap items-start gap-3">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-border/80 bg-card shadow-sm">
              <Pencil className="size-5 text-primary" aria-hidden />
            </span>
            <div className="space-y-2">
              <Badge variant="outline" className="font-normal">
                <Sparkles className="mr-1 size-3" />
                Edit homepage features
              </Badge>
              <h1 className="text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
                Edit features section
              </h1>
              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Section headline, intro text, and up to four cards — each with copy,
                background colour, and optional background image.
              </p>
              <code className="inline-block rounded-md border border-border bg-muted/50 px-2 py-0.5 font-mono text-xs text-muted-foreground">
                {id}
              </code>
            </div>
          </div>
        </div>

        <Button type="button" variant="outline" className="gap-2 shrink-0" asChild>
          <Link href={`/admin/homepage/features/${id}/view`}>
            <Eye className="size-4" />
            View
          </Link>
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-10">
        <div className="flex flex-col gap-4 rounded-2xl border border-border/80 bg-card/90 p-5 shadow-sm backdrop-blur-sm dark:bg-card/60 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-6">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Actions
            </p>
            <p className="text-sm text-muted-foreground">
              Saves via PATCH and returns to the list.
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <Button type="button" variant="outline" asChild>
              <Link href="/admin/homepage/features">Cancel</Link>
            </Button>
            <Button type="submit" size="lg" className="min-w-[168px] gap-2" disabled={locked}>
              {saving ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Saving…
                </>
              ) : (
                <>
                  <Save className="size-4" />
                  Save changes
                </>
              )}
            </Button>
          </div>
        </div>

        <Card className="border-border/80 shadow-md">
          <CardHeader className="border-b border-border bg-muted/35 space-y-1">
            <CardTitle className="text-lg">Section content</CardTitle>
            <CardDescription>
              Main heading and paragraph shown above the feature cards grid.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 pt-6">
            <div className="space-y-2">
              <Label htmlFor="feat-title">Section title</Label>
              <Input
                id="feat-title"
                {...register("title")}
                placeholder="e.g. Why choose Cybrom"
                disabled={locked}
                className="h-11 text-base"
              />
            </div>
            <Separator />
            <div className="space-y-2">
              <Label htmlFor="feat-desc">Description</Label>
              <Textarea
                id="feat-desc"
                {...register("description")}
                placeholder="Introductory copy for the features block…"
                disabled={locked}
                className="min-h-[120px] resize-y"
              />
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold tracking-tight">Feature cards</h2>
              <p className="text-sm text-muted-foreground">
                Maximum four cards. Each card can use a colour wash and/or a background image.
              </p>
            </div>
            <Badge variant="secondary" className="font-normal tabular-nums">
              {fields.length} / 4 cards
            </Badge>
          </div>

          <div className="space-y-6">
            {fields.map((field, index) => {
              const bgUrl = watch(`cards.${index}.bgimage`);
              const bgCol = watch(`cards.${index}.bgcolor`) || "#6366f1";

              return (
                <Card
                  key={field.id}
                  className="overflow-hidden border-border/80 shadow-sm ring-1 ring-border/40"
                >
                  <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b border-border bg-muted/25 py-4">
                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
                        <Layers className="size-4 text-primary" />
                      </span>
                      <div>
                        <CardTitle className="text-base">Card {index + 1}</CardTitle>
                        <CardDescription className="text-xs">
                          Title, body, accent colour, optional BG image
                        </CardDescription>
                      </div>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                      onClick={() => remove(index)}
                      disabled={locked || fields.length <= 1}
                    >
                      <Trash2 className="mr-1 size-4" />
                      Remove
                    </Button>
                  </CardHeader>
                  <CardContent className="space-y-5 pt-6">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor={`card-title-${index}`}>Card title</Label>
                        <Input
                          id={`card-title-${index}`}
                          {...register(`cards.${index}.title`)}
                          placeholder="Short headline"
                          disabled={locked}
                          className="h-10"
                        />
                      </div>
                      <div className="space-y-2 sm:col-span-2">
                        <Label htmlFor={`card-desc-${index}`}>Card description</Label>
                        <Textarea
                          id={`card-desc-${index}`}
                          {...register(`cards.${index}.description`)}
                          placeholder="Supporting text"
                          disabled={locked}
                          className="min-h-[88px] resize-y"
                        />
                      </div>
                    </div>

                    <Separator />

                    <div className="grid gap-6 md:grid-cols-2">
                      <div className="space-y-3">
                        <Label className="flex items-center gap-2 text-sm">
                          <Palette className="size-4 text-muted-foreground" />
                          Background colour
                        </Label>
                        <div className="flex flex-wrap items-center gap-3">
                          <Input
                            type="color"
                            {...register(`cards.${index}.bgcolor`)}
                            disabled={locked}
                            className="h-11 w-16 shrink-0 cursor-pointer rounded-md border border-border p-1"
                          />
                          <Input
                            value={watch(`cards.${index}.bgcolor`) ?? ""}
                            onChange={(e) =>
                              setValue(`cards.${index}.bgcolor`, e.target.value, {
                                shouldDirty: true,
                              })
                            }
                            disabled={locked}
                            className="h-10 max-w-[11rem] font-mono text-xs"
                            placeholder="#6366f1"
                            aria-label="Hex colour value"
                          />
                        </div>
                        <div
                          className="h-10 rounded-lg border border-border shadow-inner"
                          style={{ backgroundColor: bgCol }}
                          aria-hidden
                        />
                      </div>

                      <div className="space-y-3">
                        <Label htmlFor={`bg-file-${index}`} className="flex items-center gap-2">
                          <ImageIcon className="size-4 text-muted-foreground" />
                          Background image
                        </Label>
                        <input
                          id={`bg-file-${index}`}
                          type="file"
                          accept="image/*"
                          disabled={locked}
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) uploadBgImage(index, f);
                            e.target.value = "";
                          }}
                          className={cn(
                            "h-10 w-full cursor-pointer rounded-md border border-input bg-background px-2 text-sm",
                            "file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
                          )}
                        />
                        {uploadingIndex === index ? (
                          <p className="flex items-center gap-2 text-xs text-muted-foreground">
                            <Loader2 className="size-3.5 animate-spin" />
                            Uploading…
                          </p>
                        ) : null}
                      </div>
                    </div>

                    {bgUrl?.trim() ? (
                      <div className="overflow-hidden rounded-xl border border-border bg-muted/20">
                        <p className="border-b border-border/80 bg-muted/40 px-3 py-2 text-xs font-medium text-muted-foreground">
                          Preview
                        </p>
                        <div
                          className="p-4"
                          style={{
                            background: `linear-gradient(135deg, ${bgCol}33 0%, transparent 55%), linear-gradient(transparent, transparent)`,
                          }}
                        >
                          <img
                            src={bgUrl}
                            alt=""
                            className="mx-auto max-h-52 w-full max-w-md rounded-lg border border-border object-cover shadow-sm"
                          />
                        </div>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border py-10 text-center text-sm text-muted-foreground">
                        <ImageIcon className="size-8 opacity-40" />
                        No background image — colour fill only, or upload above.
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <Button
            type="button"
            variant="outline"
            className="w-full sm:w-auto"
            disabled={locked || fields.length >= 4}
            onClick={() => append(emptyCard())}
          >
            <Plus className="mr-2 size-4" />
            Add card {fields.length >= 4 ? "(max 4)" : ""}
          </Button>
        </div>
      </form>
    </div>
  );
}
