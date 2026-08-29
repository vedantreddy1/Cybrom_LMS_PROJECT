"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { Pencil, Plus } from "lucide-react";

// interface Program {
//   _id: string;
//   title: string;
// }
interface Program {
  _id: string;
  title: string;
  subprograms: {
    title: string;
    slug: string;
  }[];
}
// interface ShortTermProgram {
//   id: string;
//   title: string;
//   slug: string;
//   urlslug: string;
//   description?: string;
//   programId: string;
// }
interface ShortTermProgram {
  id: string;
  title: string;
  slug: string;
  urlslug: string;
  description?: string;
  programId: string;
  subprogramSlug: string; // ADD
}
const emptyForm = (): Partial<ShortTermProgram> => ({});

export default function ShortTermProgramsPage() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [shortTerms, setShortTerms] = useState<ShortTermProgram[]>([]);
  const [form, setForm] = useState<Partial<ShortTermProgram>>(emptyForm());
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    fetch("/api/programs")
      .then((res) => res.json())
      .then(setPrograms)
      .catch(() => toast.error("Failed to load programs"));
    fetch("/api/shortterm-programs")
      .then((res) => res.json())
      .then(setShortTerms)
      .catch(() => toast.error("Failed to load short-term programs"));
  }, []);

  const generateSlug = (text: string) =>
    text.toLowerCase().trim().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "title" ? { slug: generateSlug(value) } : {}),
    }));
  };

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setForm(emptyForm());
  }, []);

  const openAddModal = useCallback(() => {
    setForm(emptyForm());
    setModalOpen(true);
  }, []);

  const openEditModal = useCallback((row: ShortTermProgram) => {
    setForm({ ...row });
    setModalOpen(true);
  }, []);

  const handleSubmit = async () => {
    if (!form.title || !form.urlslug || !form.programId || !form.subprogramSlug) {
      toast.error("Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/programs/shortterm/${form.programId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error("Failed");

      const data = await res.json();
      setShortTerms(data.shortTerms);
      toast.success(data.message);
      closeModal();
    } catch (err) {
      console.error(err);
      toast.error("Error submitting short-term program");
    } finally {
      setLoading(false);
    }
  };

  const columns: ColumnDef<ShortTermProgram>[] = useMemo(
    () => [
      {
        accessorKey: "title",
        header: "Title",
        meta: {
          headerClassName: "min-w-[8rem]",
          cellClassName: "max-w-[14rem] align-top font-medium whitespace-normal",
        },
        cell: ({ row }) => (
          <span className="line-clamp-2 text-sm">{row.original.title}</span>
        ),
      },
      {
        accessorKey: "urlslug",
        header: "URL slug",
        meta: {
          headerClassName: "min-w-[7rem]",
          cellClassName: "align-top whitespace-normal",
        },
        cell: ({ row }) => (
          <code className="rounded bg-muted/80 px-1.5 py-0.5 font-mono text-xs">
            {row.original.urlslug}
          </code>
        ),
      },
      {
        accessorKey: "description",
        header: "Description",
        meta: {
          headerClassName: "min-w-[10rem] max-w-[16rem]",
          cellClassName: "max-w-[16rem] align-top whitespace-normal text-muted-foreground",
        },
        cell: ({ row }) => {
          const d = row.original.description;
          if (!d) return <span className="text-muted-foreground">—</span>;
          return <p className="line-clamp-3 text-sm leading-snug">{d}</p>;
        },
      },
      {
        accessorKey: "programId",
        header: "Program",
        meta: {
          headerClassName: "min-w-[8rem]",
          cellClassName: "align-top whitespace-normal",
        },
        cell: ({ row }) =>
          programs.find((p) => p._id === row.original.programId)?.title ?? (
            <span className="text-muted-foreground">—</span>
          ),
      },
      {
        id: "actions",
        header: "Actions",
        enableSorting: false,
        meta: {
          headerClassName: "w-[5rem] text-right",
          cellClassName: "text-right align-middle",
        },
        cell: ({ row }) => (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="h-8 gap-1.5"
            onClick={() => openEditModal(row.original)}
          >
            <Pencil className="size-3.5" />
            Edit
          </Button>
        ),
      },
    ],
    [programs, openEditModal]
  );

  const isEditing = Boolean(form.id);
  const programLabel = programs.find((p) => p._id === form.programId)?.title;

  return (
    <div className="mx-auto min-h-0 w-full max-w-5xl space-y-8 px-4 py-6 sm:px-6 sm:py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <header className="space-y-2">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            Short-term programs
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Link quick courses to a parent program. Use{" "}
            <strong className="font-medium text-foreground">
              Add short-term program
            </strong>{" "}
            to create, or{" "}
            <strong className="font-medium text-foreground">Edit</strong> from
            the table. Title drives the internal slug.
          </p>
        </header>
        <Button
          type="button"
          className="h-10 shrink-0 gap-2 self-start"
          onClick={openAddModal}
        >
          <Plus className="size-4" />
          Add short-term program
        </Button>
      </div>

      <Dialog
        open={modalOpen}
        onOpenChange={(open) => {
          if (!open) closeModal();
          else setModalOpen(true);
        }}
      >
        <DialogContent className="flex max-h-[min(90vh,680px)] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg">
          <DialogHeader className="shrink-0 border-b border-border bg-muted/40 px-6 py-4 text-left">
            <DialogTitle>
              {isEditing ? "Edit short-term program" : "Add short-term program"}
            </DialogTitle>
            <DialogDescription>
              {isEditing
                ? "Update this entry and save. The API matches by entry id inside the parent program."
                : "Choose a parent program and set title plus public URL slug."}{" "}
              Description is optional.
            </DialogDescription>
            {isEditing ? (
              <span className="inline-flex w-fit rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                Editing
              </span>
            ) : null}
          </DialogHeader>

          <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
            <div className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="modal-programId">Parent program</Label>
                <Select
                  value={form.programId || undefined}
                  onValueChange={(value) =>
                    setForm((prev) => ({
                      ...prev,
                      programId: value,
                    }))
                  }
                >
                  <SelectTrigger id="modal-programId" className="h-10 w-full">
                    <SelectValue placeholder="Select a program" />
                  </SelectTrigger>
                  <SelectContent>
                    {programs.length === 0 ? (
                      <div className="px-2 py-3 text-sm text-muted-foreground">
                        No programs found.
                      </div>
                    ) : (
                      programs.map((p) => (
                        <SelectItem key={p._id} value={p._id}>
                          {p.title}
                        </SelectItem>
                      ))
                    )}
                  </SelectContent>
                </Select>
                {programLabel ? (
                  <p className="text-xs text-muted-foreground">
                    Selected:{" "}
                    <span className="font-medium text-foreground">
                      {programLabel}
                    </span>
                  </p>
                ) : null}
              </div>
              <div className="space-y-2">
                <Label>Parent subprogram</Label>

                <Select
                  value={form.subprogramSlug || undefined}
                  onValueChange={(value) =>
                    setForm((prev) => ({
                      ...prev,
                      subprogramSlug: value,
                    }))
                  }
                >
                  <SelectTrigger className="h-10 w-full">
                    <SelectValue placeholder="Select a subprogram" />
                  </SelectTrigger>

                  <SelectContent>
                    {programs
                      .find((p) => p._id === form.programId)
                      ?.subprograms?.map((sub) => (
                        <SelectItem key={sub.slug} value={sub.slug}>
                          {sub.title}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="modal-title">Title</Label>
                <Input
                  id="modal-title"
                  name="title"
                  value={form.title || ""}
                  onChange={handleChange}
                  placeholder="e.g. Winter bootcamp"
                  className="h-10"
                />
                {form.slug ? (
                  <p className="text-xs text-muted-foreground">
                    Generated slug:{" "}
                    <code className="rounded bg-muted px-1 py-0.5 font-mono">
                      {form.slug}
                    </code>
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <Label htmlFor="modal-urlslug">Public URL slug</Label>
                <Input
                  id="modal-urlslug"
                  name="urlslug"
                  value={form.urlslug || ""}
                  onChange={handleChange}
                  placeholder="winter-bootcamp"
                  className="h-10 font-mono text-sm"
                />
                <p className="text-xs text-muted-foreground">
                  Used in URLs (lowercase, hyphens).
                </p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="modal-description">Description</Label>
                <Textarea
                  id="modal-description"
                  name="description"
                  value={form.description || ""}
                  onChange={handleChange}
                  placeholder="Short summary for listings and SEO"
                  className="min-h-[100px] resize-y"
                />
              </div>
            </div>
          </div>

          <Separator />

          <DialogFooter className="shrink-0 gap-2 border-t border-border bg-muted/20 px-6 py-4 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={closeModal}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="button"
              className="min-w-[140px] gap-2"
              onClick={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                "Saving…"
              ) : isEditing ? (
                <>
                  <Pencil className="size-4" />
                  Update
                </>
              ) : (
                <>
                  <Plus className="size-4" />
                  Add
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Card className="overflow-hidden border-border/80 shadow-sm">
        <CardHeader className="space-y-1 border-b border-border bg-muted/40">
          <CardTitle className="text-lg">All short-term programs</CardTitle>
          <CardDescription>
            {shortTerms.length} entries · search and columns below.
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <DataTable
            columns={columns}
            data={shortTerms}
            compact
            tableMinWidthClassName="w-full min-w-[720px]"
            tableCardClassName={cn("rounded-lg border-0 shadow-none")}
          />
        </CardContent>
      </Card>
    </div>
  );
}
