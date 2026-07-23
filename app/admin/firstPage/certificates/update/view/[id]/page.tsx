"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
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
import { toast } from "sonner";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarClock,
  ExternalLink,
  FileText,
  ImageIcon,
  Pencil,
} from "lucide-react";
import { cn } from "@/lib/utils";

type CertificateData = {
  tabtitle: string;
  subtitle: string;
  title: string;
  description: string;
  logo?: string;
  certificate?: string;
  createdAt?: string;
  updatedAt?: string;
};

function ViewLoadingSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Skeleton className="h-10 w-40" />
        <Skeleton className="h-10 w-32" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <Card className="overflow-hidden border-border/60 shadow-sm">
          <CardHeader className="space-y-3">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-8 w-3/4 max-w-md" />
            <Skeleton className="h-4 w-full" />
          </CardHeader>
          <CardContent className="space-y-4">
            <Skeleton className="mx-auto h-28 w-28 rounded-2xl" />
            <Skeleton className="h-24 w-full rounded-lg" />
          </CardContent>
        </Card>
        <Skeleton className="min-h-[320px] rounded-xl lg:min-h-[420px]" />
      </div>
    </div>
  );
}

export default function ViewCertificatePage() {
  const [data, setData] = useState<CertificateData | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const params = useParams();
  const rawId = params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  useEffect(() => {
    const fetchCertificate = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setFailed(false);
        const res = await axios.get(`${api}/api/certificate/${id}`);
        setData(res.data);
      } catch {
        setFailed(true);
        toast.error("Failed to fetch certificate data");
      } finally {
        setLoading(false);
      }
    };

    fetchCertificate();
  }, [id, api]);

  if (loading) {
    return <ViewLoadingSkeleton />;
  }

  if (failed || !data) {
    return (
      <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-16 text-center">
        <div className="rounded-full bg-muted p-4">
          <FileText className="h-10 w-10 text-muted-foreground" />
        </div>
        <div className="space-y-2">
          <h1 className="text-xl font-semibold tracking-tight">
            Couldn&apos;t load certificate
          </h1>
          <p className="text-sm text-muted-foreground">
            Check the link or try again from the list.
          </p>
        </div>
        <Button asChild variant="default">
          <Link href="/admin/firstPage/certificates">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to certificates
          </Link>
        </Button>
      </div>
    );
  }

  const certPath =
    data.certificate?.split("?")[0]?.split("#")[0]?.toLowerCase() ?? "";
  const isPdf = certPath.endsWith(".pdf");

  const editHref = `/admin/firstPage/certificates/update/edit/${id}`;

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 pb-10 md:p-6">
      {/* Top bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="outline" size="sm" asChild className="gap-1.5">
            <Link href="/admin/firstPage/certificates">
              <ArrowLeft className="h-4 w-4" />
              All certificates
            </Link>
          </Button>
          <Separator orientation="vertical" className="hidden h-6 sm:block" />
          <span className="text-sm text-muted-foreground">
            Viewing entry ·{" "}
            <span className="font-mono text-xs text-foreground/80">{id}</span>
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" asChild className="gap-1.5">
            <Link href={editHref}>
              <Pencil className="h-4 w-4" />
              Edit
            </Link>
          </Button>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-start">
        {/* Copy + meta */}
        <Card className="overflow-hidden border-border/60 shadow-sm">
          <CardHeader className="space-y-3 pb-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="secondary" className="font-medium">
                {data.tabtitle || "Certificate"}
              </Badge>
              {data.subtitle ? (
                <span className="text-sm text-muted-foreground">{data.subtitle}</span>
              ) : null}
            </div>
            <CardTitle className="text-2xl font-semibold leading-tight tracking-tight md:text-3xl">
              {data.title}
            </CardTitle>
            <CardDescription className="text-base leading-relaxed text-muted-foreground">
              {data.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-2">
            {data.logo ? (
              <div>
                <p className="mb-2 flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  <ImageIcon className="h-3.5 w-3.5" />
                  Logo
                </p>
                <div className="flex justify-center rounded-2xl border border-border/80 bg-muted/30 p-6">
                  <Image
                    src={data.logo}
                    alt="Partner or issuer logo"
                    width={160}
                    height={160}
                    className="h-auto max-h-40 w-auto max-w-full object-contain"
                  />
                </div>
              </div>
            ) : null}

            <Separator />

            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              {data.createdAt ? (
                <div className="flex gap-3 rounded-lg border border-border/60 bg-muted/20 px-3 py-2.5">
                  <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <dt className="text-xs font-medium text-muted-foreground">Created</dt>
                    <dd className="font-medium tabular-nums text-foreground">
                      {new Date(data.createdAt).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </dd>
                  </div>
                </div>
              ) : null}
              {data.updatedAt ? (
                <div className="flex gap-3 rounded-lg border border-border/60 bg-muted/20 px-3 py-2.5">
                  <CalendarClock className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                  <div>
                    <dt className="text-xs font-medium text-muted-foreground">Updated</dt>
                    <dd className="font-medium tabular-nums text-foreground">
                      {new Date(data.updatedAt).toLocaleString(undefined, {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </dd>
                  </div>
                </div>
              ) : null}
            </dl>
          </CardContent>
        </Card>

        {/* Asset preview */}
        <Card
          className={cn(
            "overflow-hidden border-border/60 shadow-sm",
            "bg-gradient-to-br from-card via-card to-muted/30"
          )}
        >
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Certificate file</CardTitle>
            <CardDescription>
              Preview or open the uploaded certificate in a new tab.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {data.certificate ? (
              <>
                <div
                  className={cn(
                    "relative flex min-h-[280px] items-center justify-center overflow-hidden rounded-xl border border-dashed border-border/80 bg-muted/40 p-4 md:min-h-[360px]"
                  )}
                >
                  {isPdf ? (
                    <div className="flex max-w-sm flex-col items-center gap-4 text-center">
                      <div className="rounded-2xl bg-background p-5 shadow-sm ring-1 ring-border/60">
                        <FileText className="mx-auto h-14 w-14 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium">PDF document</p>
                        <p className="text-sm text-muted-foreground">
                          Open to review or download the certificate.
                        </p>
                      </div>
                      <Button asChild className="gap-2">
                        <a
                          href={data.certificate}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Open PDF
                        </a>
                      </Button>
                    </div>
                  ) : (
                    <div className="relative h-full w-full">
                      <Image
                        src={data.certificate}
                        alt="Certificate preview"
                        width={720}
                        height={480}
                        className="mx-auto max-h-[min(52vh,480px)] w-auto max-w-full rounded-lg object-contain shadow-md"
                      />
                    </div>
                  )}
                </div>
                {!isPdf ? (
                  <div className="flex flex-wrap justify-end gap-2">
                    <Button variant="outline" size="sm" asChild className="gap-1.5">
                      <a
                        href={data.certificate}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="h-4 w-4" />
                        Open full size
                      </a>
                    </Button>
                  </div>
                ) : null}
              </>
            ) : (
              <div className="flex min-h-[200px] flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-muted-foreground/25 bg-muted/30 px-6 py-12 text-center">
                <FileText className="h-10 w-10 text-muted-foreground/60" />
                <p className="text-sm text-muted-foreground">No file uploaded for this entry.</p>
                <Button variant="secondary" size="sm" asChild>
                  <Link href={editHref}>Add certificate file</Link>
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
