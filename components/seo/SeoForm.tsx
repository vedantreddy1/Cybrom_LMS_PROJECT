"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import * as XLSX from "xlsx";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import DynamicProgramSeo from "./DynamicProgramSeo";
import { AVAILABLE_SCHEMAS } from "@/lib/schema/config";


export type SeoShape = {
  page?: string;
  program?: string;
  subprogram?: string;
  type?: string;
  shortterm?: string;
  enabledSchemas?: string[];

  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string;
  canonical?: string;
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
};

type Props = {
  initial?: SeoShape;
  onSubmit: (data: SeoShape) => Promise<void>;
  submitting?: boolean;
  programs: any[];
};

export default function SeoFormFull({
  initial = {},
  programs,
  onSubmit,
  submitting = false,
}: Props) {
  const { control, handleSubmit, setValue, watch } = useForm<SeoShape>({
    defaultValues: {
      ...initial,
      robots: initial.robots || "index, follow",
    },
  });

  const [ogFile, setOgFile] = useState<File | null>(null);
  const [twitterFile, setTwitterFile] = useState<File | null>(null);

  // --------------------
  // IMAGE UPLOAD
  // --------------------
  const uploadToCloudinary = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);

    const res = await fetch("/api/upload", { method: "POST", body: formData });
    const data = await res.json();

    if (!res.ok) throw new Error("Upload failed");
    return data.secure_url;
  };

  const urlToFile = async (url: string, filename: string) => {
    const res = await fetch(url);
    const blob = await res.blob();
    return new File([blob], filename, { type: blob.type });
  };

  // --------------------
  // EXCEL IMPORT
  // --------------------
  const handleExcelUpload = (event: any) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      const workbook = XLSX.read(e.target?.result, { type: "binary" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows: any[] = XLSX.utils.sheet_to_json(sheet);

      if (!rows.length) return toast.error("Excel empty");

      const seo = rows[0];

      Object.keys(seo).forEach((key) => {
        setValue(key as keyof SeoShape, seo[key], { shouldValidate: true });
      });

      toast.success("Excel Loaded Successfully");
    };

    reader.readAsBinaryString(file);
  };

  // --------------------
  // FINAL SUBMIT
  // --------------------
  const submit = async (data: SeoShape) => {
    try {
      let updated = { ...data };
      // OG image
      if (ogFile) updated.ogImage = await uploadToCloudinary(ogFile);
      else if (updated.ogImage?.startsWith("http")) {
        const file = await urlToFile(updated.ogImage, "og.png");
        updated.ogImage = await uploadToCloudinary(file);
      }

      // Twitter image
      if (twitterFile) updated.twitterImage = await uploadToCloudinary(twitterFile);
      else if (updated.twitterImage?.startsWith("http")) {
        const file = await urlToFile(updated.twitterImage, "twitter.png");
        updated.twitterImage = await uploadToCloudinary(file);
      }

      await onSubmit(updated);
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-6">
      {/* ------------------------
         PROGRAM / PAGE Dropdowns
      ------------------------ */}
      <DynamicProgramSeo control={control} programs={programs} />

      {/* ------------------------
          EXCEL IMPORT
      ------------------------ */}
      <div>
        <Label>Upload Excel File (.xlsx)</Label>
        <Input
          type="file"
          accept=".xlsx,.xls,.csv"
          onChange={handleExcelUpload}
        />
      </div>

      {/* ------------------------
          SEO BASIC FIELDS
      ------------------------ */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Controller
          control={control}
          name="metaTitle"
          render={({ field }) => (
            <div>
              <Label>Meta Title</Label>
              <Input {...field} />
            </div>
          )}
        />

        <Controller
          control={control}
          name="metaKeywords"
          render={({ field }) => (
            <div>
              <Label>Meta Keywords</Label>
              <Input {...field} />
            </div>
          )}
        />

        <Controller
          control={control}
          name="metaDescription"
          render={({ field }) => (
            <div className="md:col-span-2">
              <Label>Meta Description</Label>
              <Textarea {...field} />
            </div>
          )}
        />

        <Controller
          control={control}
          name="canonical"
          render={({ field }) => (
            <div>
              <Label>Canonical</Label>
              <Input {...field} />
            </div>
          )}
        />

        <Controller
          control={control}
          name="robots"
          render={({ field }) => (
            <div>
              <Label>Robots</Label>
              <Input {...field} />
            </div>
          )}
        />
      </div>

      {/* ------------------------
          OG FIELDS
      ------------------------ */}
      <div>
        <h4 className="font-semibold">Open Graph</h4>

        <Controller
          control={control}
          name="ogTitle"
          render={({ field }) => (
            <>
              <Label>OG Title</Label>
              <Input {...field} />
            </>
          )}
        />

        <Controller
          control={control}
          name="ogImage"
          render={({ field }) => (
            <>
              <Label className="mt-2">OG Image (URL)</Label>
              <Input {...field} />
            </>
          )}
        />

        <Label className="mt-2">Upload OG Image</Label>
        <Input
          type="file"
          onChange={(e) => setOgFile(e.target.files?.[0] || null)}
        />

        <Controller
          control={control}
          name="ogDescription"
          render={({ field }) => (
            <>
              <Label className="mt-2">OG Description</Label>
              <Textarea {...field} />
            </>
          )}
        />
      </div>

      {/* ------------------------
          TWITTER FIELDS
      ------------------------ */}
      <div>
        <h4 className="font-semibold">Twitter Card</h4>

        <Controller
          control={control}
          name="twitterTitle"
          render={({ field }) => (
            <>
              <Label>Twitter Title</Label>
              <Input {...field} />
            </>
          )}
        />

        <Controller
          control={control}
          name="twitterImage"
          render={({ field }) => (
            <>
              <Label className="mt-2">Twitter Image (URL)</Label>
              <Input {...field} />
            </>
          )}
        />

        <Label className="mt-2">Upload Twitter Image</Label>
        <Input
          type="file"
          onChange={(e) => setTwitterFile(e.target.files?.[0] || null)}
        />

        <Controller
          control={control}
          name="twitterDescription"
          render={({ field }) => (
            <>
              <Label className="mt-2">Twitter Description</Label>
              <Textarea {...field} />
            </>
          )}
        />
      </div>
      {/* Custom Schema */}
      <div>
        <Label className="font-semibold">Enabled Schemas</Label>

        <Controller
          control={control}
          name="enabledSchemas"
          defaultValue={[]}
          render={({ field }) => (
            <div className="mt-2 space-y-2">
              {AVAILABLE_SCHEMAS.map((schema) => (
                <label key={schema.key} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={field.value?.includes(schema.key) || false}
                    onChange={(e) => {
                      const current = field.value || [];

                      if (e.target.checked) {
                        field.onChange([...current, schema.key]);
                      } else {
                        field.onChange(current.filter((s) => s !== schema.key));
                      }
                    }}
                  />

                  {schema.label}
                </label>
              ))}
            </div>
          )}
        />
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Saving..." : "Save SEO"}
      </Button>
    </form>
  );
}
