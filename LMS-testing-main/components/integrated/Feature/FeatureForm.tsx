"use client";

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { getUploadedAssetUrl } from "@/lib/upload-response";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";

interface FeatureItem {
  titleText: string;
  subHeading: string;
  description: string;
  image: string;
  file?: File | null;
  preview?: string;
}

interface FeatureFormProps {
  initialData?: { items?: FeatureItem[] };
  onSubmit: (data: { items: FeatureItem[] }) => void | Promise<void>;
  mode?: "create" | "edit";
}

const emptyItem = (): FeatureItem => ({
  titleText: "",
  subHeading: "",
  description: "",
  image: "",
  file: undefined,
  preview: undefined,
});

const FeatureForm: React.FC<FeatureFormProps> = ({ initialData, onSubmit, mode = "create" }) => {
  const [items, setItems] = useState<FeatureItem[]>([emptyItem()]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData === undefined) return;

    const raw = initialData.items;
    if (!raw || raw.length === 0) {
      setItems([emptyItem()]);
      return;
    }

    setItems(
      raw.map((item) => ({
        titleText: item.titleText || "",
        subHeading: item.subHeading || "",
        description: item.description || "",
        image: item.image || "",
        file: undefined,
        preview: undefined,
      }))
    );
  }, [initialData]);

  const handleChange = (index: number, field: keyof FeatureItem, value: string | File | null) => {
    setItems((prev) =>
      prev.map((row, i) => {
        if (i !== index) return row;
        const next = { ...row, [field]: value } as FeatureItem;
        if (field === "file" && value instanceof File) {
          if (row.preview) URL.revokeObjectURL(row.preview);
          next.preview = URL.createObjectURL(value);
        }
        if (field === "file" && value === null) {
          if (row.preview) URL.revokeObjectURL(row.preview);
          next.preview = undefined;
        }
        return next;
      })
    );
  };

  const addItem = () => {
    setItems((prev) => [...prev, emptyItem()]);
  };

  const removeItem = (index: number) => {
    setItems((prev) => {
      const row = prev[index];
      if (row?.preview) URL.revokeObjectURL(row.preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  const uploadFile = async (file: File) => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();
    if (!res.ok) {
      throw new Error(typeof data?.error === "string" ? data.error : "Upload failed");
    }
    const url = getUploadedAssetUrl(data);
    if (!url) throw new Error("Upload response missing image URL");
    return url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);

    try {
      const updatedItems = await Promise.all(
        items.map(async (item) => {
          if (item.file) {
            const imageUrl = await uploadFile(item.file);
            return { ...item, image: imageUrl, file: undefined, preview: undefined };
          }
          return item;
        })
      );

      const payloadItems = updatedItems.map(({ file, preview, ...rest }) => rest);

      for (const row of payloadItems) {
        if (!row.titleText.trim()) {
          toast.error("Each item needs a title.");
          setLoading(false);
          return;
        }
        if (!row.description.trim()) {
          toast.error("Each item needs a description.");
          setLoading(false);
          return;
        }
        if (!row.image?.trim()) {
          toast.error("Each item needs an image URL or an uploaded file.");
          setLoading(false);
          return;
        }
      }

      await onSubmit({ items: payloadItems });
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col gap-3 rounded-xl border border-border/80 bg-card p-4 shadow-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-5">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold tracking-tight text-foreground">
            {mode === "edit" ? "Update cards" : "Build your cards"}
          </h2>
          <p className="text-sm text-muted-foreground">
            Add one block per feature. Paste an image URL or upload — both fill the same field.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button type="button" variant="outline" onClick={addItem} disabled={loading}>
            <Plus className="mr-2 size-4" />
            Add item
          </Button>
          <Button type="submit" disabled={loading} size="lg" className="min-w-[140px]">
            {loading ? (
              <span className="flex items-center gap-2">
                <Loader2 className="size-4 animate-spin" />
                Saving…
              </span>
            ) : mode === "edit" ? (
              "Save changes"
            ) : (
              "Create section"
            )}
          </Button>
        </div>
      </div>

      <div className="space-y-6">
        {items.map((item, index) => (
          <Card key={index} className="overflow-hidden border-border/80 shadow-sm">
            <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-3 border-b border-border bg-muted/30 space-y-0 py-4">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <CardTitle className="text-base">Item {index + 1}</CardTitle>
                  <Badge variant="secondary" className="font-normal">
                    Card {index + 1} of {items.length}
                  </Badge>
                </div>
                <CardDescription>Title, subheading, description, and image.</CardDescription>
              </div>
              {items.length > 1 ? (
                <Button
                  type="button"
                  variant="destructive"
                  size="sm"
                  className="shrink-0"
                  onClick={() => removeItem(index)}
                  disabled={loading}
                >
                  <Trash2 className="mr-1 size-4" />
                  Remove
                </Button>
              ) : null}
            </CardHeader>
            <CardContent className="space-y-5 pt-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`title-${index}`}>Title</Label>
                  <Input
                    id={`title-${index}`}
                    placeholder="Feature headline"
                    value={item.titleText}
                    onChange={(e) => handleChange(index, "titleText", e.target.value)}
                    disabled={loading}
                    className="h-10"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`sub-${index}`}>Subheading</Label>
                  <Input
                    id={`sub-${index}`}
                    placeholder="Short line under the title"
                    value={item.subHeading}
                    onChange={(e) => handleChange(index, "subHeading", e.target.value)}
                    disabled={loading}
                    className="h-10"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor={`desc-${index}`}>Description</Label>
                <Textarea
                  id={`desc-${index}`}
                  placeholder="Supporting copy for this card"
                  value={item.description}
                  onChange={(e) => handleChange(index, "description", e.target.value)}
                  disabled={loading}
                  className="min-h-[100px] resize-y"
                />
              </div>

              <Separator />

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor={`img-url-${index}`}>Image URL</Label>
                  <Input
                    id={`img-url-${index}`}
                    placeholder="https://…"
                    value={item.image}
                    onChange={(e) => handleChange(index, "image", e.target.value)}
                    disabled={loading}
                    className="h-10 font-mono text-xs"
                  />
                  <p className="text-xs text-muted-foreground">Optional if you upload a file below.</p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor={`file-${index}`}>Upload image</Label>
                  <input
                    id={`file-${index}`}
                    type="file"
                    accept="image/*"
                    disabled={loading}
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      handleChange(index, "file", f ?? null);
                    }}
                    className="h-10 w-full cursor-pointer rounded-md border border-input bg-background px-2 text-sm file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
                  />
                  <p className="text-xs text-muted-foreground">After upload, the image URL is applied on save.</p>
                </div>
              </div>

              {(item.preview || item.image) && (
                <div className="rounded-lg border border-border bg-muted/20 p-3">
                  <p className="mb-2 text-xs font-medium text-muted-foreground">Preview</p>
                  <img
                    src={item.preview || item.image}
                    alt=""
                    className="max-h-48 w-full rounded-md object-contain"
                  />
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </form>
  );
};

export default FeatureForm;
