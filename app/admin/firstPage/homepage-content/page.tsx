"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import { ColumnDef } from "@tanstack/react-table";
import { toast } from "sonner";
import { HomepageContentForm } from "./form";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import {
  Download,
  Eye,
  FileSpreadsheet,
  LayoutList,
  MoreHorizontal,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  Upload,
} from "lucide-react";

interface Content {
  _id: string;
  slug: string;
  seoTitle: string;
  seoDescription: string;
  highlights: { count: string; label: string }[];
  features: string[];
  certificationNote?: string;
}

interface ContentFormData {
  program?: string;
  subprogram?: string;
  type?: string;
  shortterm?: string;
  page?: string;
  seoTitle: string;
  seoDescription: string;
  features: string[];
  highlights: { count: string; label: string }[];
  certificationNote?: string;
}

function featuresCount(features: string[] | undefined) {
  return (features ?? []).filter((f) => f?.trim()).length;
}

export default function HomepageContentPage() {
  const [data, setData] = useState<Content[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Content | null>(null);
  const [lastSlug, setLastSlug] = useState("");
  const [formResetData, setFormResetData] = useState<Omit<Content, "_id"> | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [viewItem, setViewItem] = useState<Content | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/homepage-content", { cache: "no-store" });
      const json = await res.json();
      if (!res.ok) {
        toast.error("Could not load homepage content");
        setData([]);
        return;
      }
      setData(Array.isArray(json) ? json : []);
    } catch {
      toast.error("Network error");
      setData([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const deleteTarget = useMemo(
    () => data.find((d) => d._id === deleteId),
    [data, deleteId]
  );

  const openCreate = useCallback(() => {
    setSelected(null);
    setFormResetData(null);
    setLastSlug("");
    setDialogOpen(true);
  }, []);

  const openEdit = useCallback((item: Content) => {
    setSelected(item);
    setFormResetData(null);
    setLastSlug(item.slug || "");
    setDialogOpen(true);
  }, []);

  const openView = useCallback((item: Content) => {
    setViewItem(item);
  }, []);

  const closeViewAndEdit = useCallback(
    (item: Content) => {
      setViewItem(null);
      openEdit(item);
    },
    [openEdit]
  );

  const handleSubmit = async (formData: ContentFormData, id?: string) => {
    const effectiveSlug =
      formData.type?.trim() ||
      formData.subprogram?.trim() ||
      formData.program?.trim() ||
      formData.shortterm?.trim() ||
      lastSlug;

    setLastSlug(effectiveSlug);

    const payload: Record<string, unknown> = {
      slug: effectiveSlug,
      seoTitle: formData.seoTitle,
      seoDescription: formData.seoDescription,
      features: formData.features.map((f) => f.trim()),
      highlights: formData.highlights.map((h) => ({
        count: h.count.trim(),
        label: h.label.trim(),
      })),
      certificationNote: formData.certificationNote || "",
    };
 
    const method = id ? "PUT" : "POST";
    const url = id ? `/api/homepage-content/${id}` : `/api/homepage-content`;

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        toast.error(
          typeof err?.error === "string" ? err.error : "Failed to save content"
        );
        return;
      }
      toast.success(id ? "Content updated" : "Content saved");
      setSelected(null);
      setFormResetData(null);
      setLastSlug("");
      setDialogOpen(false);
      refresh();
    } catch {
      toast.error("Failed to save content");
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/homepage-content/${deleteId}`, { method: "DELETE" });
      if (!res.ok) {
        toast.error("Delete failed");
        return;
      }
      toast.success("Entry deleted");
      setDeleteId(null);
      if (selected?._id === deleteId) {
        setSelected(null);
        setDialogOpen(false);
      }
      refresh();
    } catch {
      toast.error("Delete failed");
    } finally {
      setDeleting(false);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const raw = new Uint8Array(event.target?.result as ArrayBuffer);
      const workbook = XLSX.read(raw, { type: "array" });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const jsonData = XLSX.utils.sheet_to_json(sheet);
      if (!Array.isArray(jsonData) || jsonData.length === 0) {
        toast.error("File has no data");
        return;
      }
      const item = jsonData[0] as Record<string, unknown>;
      const transformed: Omit<Content, "_id"> = {
        slug: String(item.slug ?? ""),
        seoTitle: String(item.seoTitle ?? ""),
        seoDescription: String(item.seoDescription ?? ""),
        certificationNote: String(item.certificationNote ?? ""),
        features:
          typeof item.features === "string"
            ? String(item.features)
                .split(",")
                .map((f) => f.trim())
            : Array.isArray(item.features)
              ? (item.features as string[])
              : [],
        highlights: [
          { count: String(item.highlightCount1 ?? "0"), label: String(item.highlightLabel1 ?? "") },
          { count: String(item.highlightCount2 ?? "0"), label: String(item.highlightLabel2 ?? "") },
        ],
      };
      setFormResetData(transformed);
      setSelected(null);
      setLastSlug(String(item.slug ?? ""));
      setDialogOpen(true);
      toast.success("Imported — review and save in the form");
    };
    reader.readAsArrayBuffer(file);
    e.target.value = "";
  };

  const downloadSample = () => {
    const sampleData = [
      {
        slug: "example-slug",
        seoTitle: "Sample SEO Title",
        seoDescription: "This is a sample SEO description.",
        certificationNote: "Optional note",
        features: "AI powered, Job-ready content",
        highlightCount1: "1000+",
        highlightLabel1: "Students",
        highlightCount2: "50+",
        highlightLabel2: "Courses",
      },
    ];
    const worksheet = XLSX.utils.json_to_sheet(sampleData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sample");
    const excelBuffer = XLSX.write(workbook, { type: "array", bookType: "xlsx" });
    saveAs(new Blob([excelBuffer], { type: "application/octet-stream" }), "sample-homepage-content.xlsx");
  }; 

  const columns = useMemo<ColumnDef<Content>[]>(
    () => [
      {
        accessorKey: "slug",
        header: "Slug",
        meta: {
          headerClassName: "w-[10%] min-w-0 font-medium",
          cellClassName: "align-top",
        },
        cell: ({ row }) => (
          <code
            className="block max-w-[6.5rem] truncate rounded bg-muted/80 px-1.5 py-0.5 font-mono text-[11px] leading-tight"
            title={`/${row.original.slug}`}
          >
            /{row.original.slug}
          </code>
        ),
      },
      {
        accessorKey: "seoTitle",
        header: "SEO title",
        meta: {
          headerClassName: "w-[20%] min-w-0",
          cellClassName: "align-top font-medium whitespace-normal break-words",
        },
        cell: ({ row }) => (
          <span className="line-clamp-2 text-xs leading-snug" title={row.original.seoTitle}>
            {row.original.seoTitle || "—"}
          </span>
        ),
      },
      {
        id: "seoDescription",
        header: "Meta",
        enableSorting: false,
        meta: {
          headerClassName: "w-[30%] min-w-0",
          cellClassName: "align-top text-muted-foreground whitespace-normal break-words",
        },
        cell: ({ row }) => (
          <span
            className="line-clamp-2 text-xs leading-snug"
            title={row.original.seoDescription?.trim() || undefined}
          >
            {row.original.seoDescription?.trim() || "—"}
          </span>
        ),
      },
      {
        id: "features",
        header: "#",
        enableSorting: false,
        meta: {
          headerClassName: "w-[5%] min-w-0 px-1 text-center",
          cellClassName: "w-[5%] min-w-0 px-1 text-center align-middle",
        },
        cell: ({ row }) => (
          <Badge variant="secondary" className="h-5 min-w-6 px-1.5 text-[10px] tabular-nums">
            {featuresCount(row.original.features)}
          </Badge>
        ),
      },
      {
        id: "highlights",
        header: "Hi.",
        enableSorting: false,
        meta: {
          headerClassName: "w-[18%] min-w-0",
          cellClassName: "align-top whitespace-normal",
        },
        cell: ({ row }) => {
          const hl = row.original.highlights ?? [];
          if (!hl.length) return <span className="text-[11px] text-muted-foreground">—</span>;
          return (
            <div className="flex flex-wrap gap-1">
              {hl.slice(0, 2).map((h, i) => (
                <Badge
                  key={i}
                  variant="outline"
                  className="max-w-[5rem] truncate px-1 py-0 text-[10px] font-normal"
                  title={`${h.count} ${h.label}`}
                >
                  <span className="font-semibold">{h.count}</span>
                  <span className="mx-0.5 text-muted-foreground">·</span>
                  <span className="truncate">{h.label}</span>
                </Badge>
              ))}
              {hl.length > 2 ? (
                <span className="text-[10px] text-muted-foreground">+{hl.length - 2}</span>
              ) : null}
            </div>
          );
        },
      },
      {
        id: "actions",
        header: "",
        enableSorting: false,
        meta: {
          headerClassName: "w-[7%] min-w-0 p-0 text-center",
          cellClassName: "w-[7%] min-w-0 p-0.5 text-center align-middle",
        },
        cell: ({ row }) => (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="h-8 w-8 shrink-0"
                aria-label="Open row actions"
              >
                <MoreHorizontal className="size-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-44">
              <DropdownMenuItem
                className="gap-2"
                onClick={() => openView(row.original)}
              >
                <Eye className="size-4" />
                View
              </DropdownMenuItem>
              <DropdownMenuItem
                className="gap-2"
                onClick={() => openEdit(row.original)}
              >
                <Pencil className="size-4" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                variant="destructive"
                className="gap-2"
                onClick={() => setDeleteId(row.original._id)}
              >
                <Trash2 className="size-4" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        ),
      },
    ],
    [openEdit, openView]
  );

  const formDefault = useMemo(
    () =>
      formResetData ||
      (selected
        ? {
            slug: lastSlug || selected.slug || "",
            seoTitle: selected.seoTitle || "",
            seoDescription: selected.seoDescription || "",
            certificationNote: selected.certificationNote || "",
            features: selected.features?.length ? selected.features : [""],
            highlights:
              selected.highlights?.length ? selected.highlights : [{ count: "", label: "" }],
          }
        : undefined),
    [formResetData, selected, lastSlug]
  );

  return (
    <div className="mx-auto min-h-screen w-full min-w-0 max-w-6xl space-y-8 p-4 sm:p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-muted/40">
            <Sparkles className="size-5 text-primary" aria-hidden />
          </div>
          <div className="space-y-1">
            <h1 className="text-xl font-semibold tracking-tight">Homepage content</h1>
            <p className="text-sm text-muted-foreground">
              SEO metadata, feature bullets, and stat highlights per program slug — edit in a
              focused modal.
            </p>
          </div>
        </div>
        <Button type="button" className="shrink-0 gap-2" onClick={openCreate}>
          <Plus className="size-4" />
          Add entry
        </Button>
      </div>

      <Card className="border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/35 pb-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="text-base font-medium">Import from spreadsheet</CardTitle>
              <CardDescription>
                Upload a row to pre-fill the form (opens the editor). Or download a sample
                template.
              </CardDescription>
            </div>
            <div className="flex flex-wrap gap-2">
              <label className="inline-flex cursor-pointer">
                <span className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium shadow-sm transition-colors hover:bg-muted/50">
                  <Upload className="size-4 text-muted-foreground" />
                  Upload file
                  <input
                    type="file"
                    accept=".xlsx,.csv,.json"
                    className="sr-only"
                    onChange={handleFileUpload}
                  />
                </span>
              </label>
              <Button type="button" variant="outline" size="sm" className="gap-2" onClick={downloadSample}>
                <Download className="size-4" />
                Sample .xlsx
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <Card className="border-border/80 shadow-sm">
        <CardHeader className="border-b border-border bg-muted/40 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <LayoutList className="size-4 text-muted-foreground" />
            <CardTitle className="text-lg">Saved entries</CardTitle>
          </div>
          <CardDescription>
            {loading
              ? "Loading…"
              : `${data.length} ${data.length === 1 ? "row" : "rows"} · search and columns below`}
          </CardDescription>
        </CardHeader>
        <CardContent className="min-w-0 pt-4">
          {!loading && data.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border/80 bg-muted/20 px-6 py-16 text-center">
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted">
                <FileSpreadsheet className="size-6 text-muted-foreground" />
              </div>
              <p className="font-medium text-foreground">No homepage content yet</p>
              <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                Create an entry for each page slug, or import a spreadsheet row to get started.
              </p>
              <Button type="button" className="mt-6 gap-2" onClick={openCreate}>
                <Plus className="size-4" />
                Add first entry
              </Button>
            </div>
          ) : (
            <DataTable
              columns={columns}
              data={data}
              loading={loading}
              compact
              tableMinWidthClassName="w-full table-fixed"
              tableCardClassName={cn("rounded-lg border-0 shadow-none")}
            />
          )}
        </CardContent>
      </Card>

      <Dialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open);
          if (!open) {
            setSelected(null);
            setFormResetData(null);
          }
        }}
      >
        <DialogContent
          showCloseButton
          className="flex h-[min(94vh,960px)] max-h-[94vh] w-[min(calc(100vw-1.5rem),92vw)] max-w-[min(92vw,1280px)] flex-col gap-0 overflow-hidden border bg-background p-0 shadow-xl sm:max-w-[min(92vw,1280px)]"
        >
          <DialogHeader className="shrink-0 space-y-1 border-b border-border bg-muted/30 px-6 py-4 text-left sm:px-8 sm:py-5">
            <DialogTitle className="text-xl font-semibold tracking-tight">
              {selected ? "Edit homepage content" : "New homepage content"}
            </DialogTitle>
            <DialogDescription className="text-pretty">
              Choose program / slug, then SEO fields, features, and highlights.
              {selected ? (
                <span className="mt-2 block font-mono text-xs text-muted-foreground">
                  Editing <span className="text-foreground">/{selected.slug}</span>
                </span>
              ) : null}
            </DialogDescription>
          </DialogHeader>
          <div className="min-h-0 min-w-0 flex-1 overflow-y-auto px-6 py-5 sm:px-8">
            <HomepageContentForm
              key={formResetData ? JSON.stringify(formResetData) : selected?._id || "new"}
              formId="homepage-content-form"
              defaultValues={formDefault}
              onSubmit={(formData) => {
                handleSubmit(formData, selected?._id);
                setFormResetData(null);
              }}
            />
          </div>
          <DialogFooter className="shrink-0 gap-2 border-t border-border bg-muted/20 px-6 py-4 sm:px-8">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDialogOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" form="homepage-content-form" className="min-w-[7rem]">
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={!!viewItem} onOpenChange={(open) => !open && setViewItem(null)}>
        <DialogContent
          showCloseButton
          className="flex max-h-[92vh] w-[min(calc(100vw-1.5rem),92vw)] max-w-[min(92vw,1280px)] flex-col gap-0 overflow-hidden border bg-background p-0 shadow-xl sm:max-w-[min(92vw,1280px)]"
        >
          <DialogHeader className="shrink-0 space-y-1 border-b border-border bg-muted/30 px-6 py-4 text-left sm:px-8 sm:py-5">
            <DialogTitle className="text-xl font-semibold tracking-tight">
              View homepage content
            </DialogTitle>
            <DialogDescription asChild>
              <div className="space-y-1">
                <span className="block font-mono text-sm text-foreground">/{viewItem?.slug ?? "—"}</span>
                <span className="text-muted-foreground">
                  Read-only preview of saved SEO, features, and highlights.
                </span>
              </div>
            </DialogDescription>
          </DialogHeader>
          <div className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden px-6 py-5 sm:px-8">
            {viewItem ? (
              <div className="grid gap-6 sm:grid-cols-2 sm:gap-8">
                <div className="space-y-5 sm:col-span-2">
                  <div className="rounded-lg border border-border/80 bg-muted/20 p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      SEO title
                    </p>
                    <p className="mt-2 break-words text-base font-semibold leading-snug text-foreground">
                      {viewItem.seoTitle?.trim() || "—"}
                    </p>
                  </div>
                  <div className="rounded-lg border border-border/80 bg-muted/20 p-4">
                    <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Meta description
                    </p>
                    <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed text-muted-foreground">
                      {viewItem.seoDescription?.trim() || "—"}
                    </p>
                  </div>
                  {viewItem.certificationNote?.trim() ? (
                    <div className="rounded-lg border border-border/80 bg-muted/20 p-4">
                      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                        Certification note
                      </p>
                      <p className="mt-2 whitespace-pre-wrap break-words text-sm leading-relaxed">
                        {viewItem.certificationNote}
                      </p>
                    </div>
                  ) : null}
                </div>
                <div className="rounded-lg border border-border/80 bg-muted/20 p-4 sm:col-span-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Features ({featuresCount(viewItem.features)})
                  </p>
                  {featuresCount(viewItem.features) ? (
                    <ul className="mt-3 list-outside list-disc space-y-2 pl-5 text-sm leading-relaxed marker:text-muted-foreground">
                      {(viewItem.features ?? [])
                        .filter((f) => f?.trim())
                        .map((f, i) => (
                          <li key={i} className="break-words pl-0.5">
                            {f}
                          </li>
                        ))}
                    </ul>
                  ) : (
                    <p className="mt-3 text-sm text-muted-foreground">—</p>
                  )}
                </div>
                <div className="rounded-lg border border-border/80 bg-muted/20 p-4 sm:col-span-1">
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Highlights
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {(() => {
                      const hl = (viewItem.highlights ?? []).filter(
                        (h) => h?.label?.trim() || h?.count?.trim()
                      );
                      return hl.length ? (
                        hl.map((h, i) => (
                          <Badge
                            key={`${h.count}-${h.label}-${i}`}
                            variant="outline"
                            className="h-auto max-w-full whitespace-normal py-1.5 text-left font-normal leading-snug"
                          >
                            <span className="font-semibold">{h.count}</span>
                            <span className="mx-1 text-muted-foreground">·</span>
                            <span className="break-words">{h.label}</span>
                          </Badge>
                        ))
                      ) : (
                        <span className="text-sm text-muted-foreground">—</span>
                      );
                    })()}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">No row selected.</p>
            )}
          </div>
          <DialogFooter className="shrink-0 gap-2 border-t border-border bg-muted/20 px-6 py-4 sm:px-8">
            <Button type="button" variant="outline" onClick={() => setViewItem(null)}>
              Close
            </Button>
            {viewItem ? (
              <Button type="button" onClick={() => closeViewAndEdit(viewItem)}>
                <Pencil className="mr-2 size-4" />
                Edit
              </Button>
            ) : null}
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && !deleting && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this entry?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes content for{" "}
              <strong className="font-mono">
                {deleteTarget?.slug ? `/${deleteTarget.slug}` : "this slug"}
              </strong>
              . This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
            <Button
              type="button"
              variant="destructive"
              disabled={deleting}
              onClick={() => confirmDelete()}
            >
              {deleting ? "Deleting…" : "Delete"}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
