"use client";

import { useForm } from "react-hook-form";
import { useState, useEffect, useCallback } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";
import { useRouter, useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ArrowLeft,
  ExternalLink,
  Eye,
  FileText,
  Loader2,
  Save,
} from "lucide-react";
import { cn } from "@/lib/utils";

type CertificateFormData = {
  tabtitle: string;
  subtitle: string;
  title: string;
  description: string;
  logo?: FileList;
  certificate?: FileList;
  logoUrl?: string;
  certificateUrl?: string;
};

function isPdfUrl(url: string) {
  const path = url.split("?")[0]?.split("#")[0]?.toLowerCase() ?? "";
  return path.endsWith(".pdf");
}

function EditLoadingSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <div className="flex flex-wrap gap-3">
        <Skeleton className="h-10 w-44" />
        <Skeleton className="h-10 w-28" />
      </div>
      <Skeleton className="h-48 w-full rounded-xl" />
      <Skeleton className="h-96 w-full rounded-xl" />
    </div>
  );
}

export default function EditCertificatePage() {
  const { register, handleSubmit, reset, watch, formState } =
    useForm<CertificateFormData>();
  const { errors } = formState;

  const [pageLoading, setPageLoading] = useState(true);
  const [fetchFailed, setFetchFailed] = useState(false);
  const [saving, setSaving] = useState(false);
  /** URLs returned from the API (unchanged until refetch). */
  const [serverLogoUrl, setServerLogoUrl] = useState<string | null>(null);
  const [serverCertUrl, setServerCertUrl] = useState<string | null>(null);
  /** Object URLs for newly picked image files (logo / certificate image). */
  const [logoBlobUrl, setLogoBlobUrl] = useState<string | null>(null);
  const [certBlobUrl, setCertBlobUrl] = useState<string | null>(null);

  const router = useRouter();
  const params = useParams();
  const rawId = params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const logoFile = watch("logo");
  const certificateFile = watch("certificate");

  const fetchCertificate = useCallback(async () => {
    if (!id) {
      setPageLoading(false);
      setFetchFailed(true);
      return;
    }
    try {
      setPageLoading(true);
      setFetchFailed(false);
      const res = await axios.get(`${api}/api/certificate/${id}`);
      const data = res.data;
      reset({
        tabtitle: data.tabtitle ?? "",
        subtitle: data.subtitle ?? "",
        title: data.title ?? "",
        description: data.description ?? "",
        logoUrl: data.logo,
        certificateUrl: data.certificate,
      });
      setServerLogoUrl(data.logo ?? null);
      setServerCertUrl(data.certificate ?? null);
    } catch {
      setFetchFailed(true);
      toast.error("Failed to fetch certificate data");
    } finally {
      setPageLoading(false);
    }
  }, [id, api, reset]);

  useEffect(() => {
    fetchCertificate();
  }, [fetchCertificate]);

  useEffect(() => {
    if (!logoFile?.length) {
      setLogoBlobUrl(null);
      return undefined;
    }
    const url = URL.createObjectURL(logoFile[0]);
    setLogoBlobUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [logoFile]);

  useEffect(() => {
    if (!certificateFile?.length) {
      setCertBlobUrl(null);
      return undefined;
    }
    const file = certificateFile[0];
    if (file.type === "application/pdf") {
      setCertBlobUrl(null);
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setCertBlobUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [certificateFile]);

  const onSubmit = async (data: CertificateFormData) => {
    if (!id) return;
    try {
      setSaving(true);
      const formData = new FormData();
      formData.append("tabtitle", data.tabtitle);
      formData.append("subtitle", data.subtitle);
      formData.append("title", data.title);
      formData.append("description", data.description);
      if (data.logo?.[0]) formData.append("logo", data.logo[0]);
      if (data.certificate?.[0]) formData.append("certificate", data.certificate[0]);

      await axios.patch(`${api}/api/certificate/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      toast.success("Certificate updated successfully");
      router.push(`/admin/firstPage/certificates/update/view/${id}`);
    } catch {
      toast.error("Failed to update certificate");
    } finally {
      setSaving(false);
    }
  };

  const selectedPdfFile =
    certificateFile?.[0]?.type === "application/pdf" ? certificateFile[0] : null;

  const logoDisplayUrl = logoBlobUrl ?? serverLogoUrl;

  const showExistingCertPdf =
    !certificateFile?.length && serverCertUrl && isPdfUrl(serverCertUrl);
  const showExistingCertImage =
    !certificateFile?.length && serverCertUrl && !isPdfUrl(serverCertUrl);

  if (pageLoading) {
    return <EditLoadingSkeleton />;
  }

  if (fetchFailed || !id) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-16 text-center">
        <FileText className="h-12 w-12 text-muted-foreground" />
        <div className="space-y-2">
          <h1 className="text-xl font-semibold">Couldn&apos;t load certificate</h1>
          <p className="text-sm text-muted-foreground">
            Check the ID or return to the list.
          </p>
        </div>
        <Button asChild>
          <Link href="/admin/firstPage/certificates">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to certificates
          </Link>
        </Button>
      </div>
    );
  }

  const viewHref = `/admin/firstPage/certificates/update/view/${id}`;

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 pb-12 md:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" asChild className="gap-1.5">
            <Link href="/admin/firstPage/certificates">
              <ArrowLeft className="h-4 w-4" />
              All certificates
            </Link>
          </Button>
          <Separator orientation="vertical" className="hidden h-6 sm:block" />
          <Button variant="ghost" size="sm" asChild className="gap-1.5 text-muted-foreground">
            <Link href={viewHref}>
              <Eye className="h-4 w-4" />
              View current
            </Link>
          </Button>
        </div>
        <p className="font-mono text-xs text-muted-foreground">
          Edit · {id}
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card className="border-border/60 shadow-sm">
          <CardHeader>
            <CardTitle className="text-xl md:text-2xl">Edit certificate</CardTitle>
            <CardDescription>
              Update copy and assets. Leave files unchanged to keep existing uploads.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="tabtitle">Tab title</Label>
                <Input
                  id="tabtitle"
                  {...register("tabtitle", { required: "Tab title is required" })}
                  placeholder="e.g. Accreditation"
                  aria-invalid={errors.tabtitle ? true : undefined}
                />
                {errors.tabtitle ? (
                  <p className="text-sm text-destructive">{errors.tabtitle.message}</p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label htmlFor="subtitle">Subtitle</Label>
                <Input
                  id="subtitle"
                  {...register("subtitle")}
                  placeholder="Short line under the tab"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                {...register("title", { required: "Title is required" })}
                placeholder="Main heading"
                aria-invalid={errors.title ? true : undefined}
              />
              {errors.title ? (
                <p className="text-sm text-destructive">{errors.title.message}</p>
              ) : null}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                {...register("description")}
                placeholder="Supporting text"
                className="min-h-[100px] resize-y"
              />
            </div>

            <Separator />

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-3">
                <div>
                  <Label htmlFor="logo">Logo</Label>
                  <p className="mb-2 text-xs text-muted-foreground">
                    PNG, JPG, or SVG. Optional replacement.
                  </p>
                  <Input
                    id="logo"
                    type="file"
                    accept=".jpg,.jpeg,.png,.svg,image/jpeg,image/png,image/svg+xml"
                    className="cursor-pointer"
                    {...register("logo")}
                  />
                </div>
                {logoDisplayUrl ? (
                  <div
                    className={cn(
                      "flex justify-center rounded-2xl border border-border/80 bg-muted/30 p-6",
                      logoFile?.length ? "ring-2 ring-primary/20" : ""
                    )}
                  >
                    <Image
                      src={logoDisplayUrl}
                      alt="Logo preview"
                      width={160}
                      height={160}
                      unoptimized={
                        logoDisplayUrl.startsWith("blob:") ||
                        logoDisplayUrl.startsWith("data:")
                      }
                      className="h-auto max-h-40 w-auto max-w-full object-contain"
                    />
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground">No logo uploaded.</p>
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <Label htmlFor="certificate">Certificate file</Label>
                  <p className="mb-2 text-xs text-muted-foreground">
                    PDF or image. Uploading replaces the file on the server.
                  </p>
                  <Input
                    id="certificate"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,.svg,application/pdf,image/*"
                    className="cursor-pointer"
                    {...register("certificate")}
                  />
                </div>

                {selectedPdfFile ? (
                  <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-muted/40 px-4 py-8 text-center">
                    <FileText className="h-12 w-12 text-primary" />
                    <div>
                      <p className="font-medium">New PDF selected</p>
                      <p className="text-sm text-muted-foreground">{selectedPdfFile.name}</p>
                    </div>
                  </div>
                ) : null}

                {certBlobUrl ? (
                  <div className="overflow-hidden rounded-xl border border-border/80 bg-muted/30 p-4">
                    <Image
                      src={certBlobUrl}
                      alt="New certificate preview"
                      width={480}
                      height={320}
                      unoptimized
                      className="mx-auto max-h-64 w-auto max-w-full rounded-lg object-contain"
                    />
                  </div>
                ) : null}

                {!certificateFile?.length && showExistingCertPdf && serverCertUrl ? (
                  <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border bg-muted/40 px-4 py-8 text-center">
                    <FileText className="h-12 w-12 text-muted-foreground" />
                    <p className="text-sm font-medium">Current file is a PDF</p>
                    <Button type="button" variant="outline" size="sm" asChild>
                      <a
                        href={serverCertUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gap-1.5"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Open current PDF
                      </a>
                    </Button>
                  </div>
                ) : null}

                {!certificateFile?.length && showExistingCertImage && serverCertUrl ? (
                  <div className="overflow-hidden rounded-xl border border-border/80 bg-muted/30 p-4">
                    <Image
                      src={serverCertUrl}
                      alt="Current certificate"
                      width={480}
                      height={320}
                      unoptimized={serverCertUrl.startsWith("blob:")}
                      className="mx-auto max-h-64 w-auto max-w-full rounded-lg object-contain"
                    />
                  </div>
                ) : null}

                {!certificateFile?.length && !serverCertUrl ? (
                  <p className="text-sm text-muted-foreground">No certificate file yet.</p>
                ) : null}
              </div>
            </div>

            <Separator />

            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={saving} className="gap-2 min-w-[140px]">
                {saving ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Saving…
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                    Save changes
                  </>
                )}
              </Button>
              <Button type="button" variant="outline" asChild disabled={saving}>
                <Link href={viewHref}>Cancel</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </div>
  );
}
