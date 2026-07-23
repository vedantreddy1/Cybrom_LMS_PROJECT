"use client";

import React, { useState, useCallback } from "react";
import { v4 as uuidv4 } from "uuid";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { getUploadedAssetUrl } from "@/lib/upload-response";
import { cn } from "@/lib/utils";
import { GripVertical, ImageIcon, Loader2, Plus, Trash2, Eye } from "lucide-react";
import { toast } from "sonner";

export type OrbitStudentRow = {
  clientId: string;
  name: string;
  image: string;
};

export type OrbitFormPayload = {
  headingTitle: string;
  highlightWord: string;
  students: { name: string; image: string }[];
};

type OrbitContentFormProps = {
  mode: "create" | "edit";
  initialHeading?: string;
  initialHighlight?: string;
  initialStudents?: { name: string; image: string }[];
  onSubmit: (data: OrbitFormPayload) => void | Promise<void>;
  /** When true, parent is navigating after save */
  submitDisabled?: boolean;
};

function toRows(
  students: { name: string; image: string }[] | undefined
): OrbitStudentRow[] {
  return (students ?? []).map((s) => ({
    clientId: uuidv4(),
    name: s.name ?? "",
    image: s.image ?? "",
  }));
}

export default function OrbitContentForm({
  mode,
  initialHeading = "",
  initialHighlight = "",
  initialStudents,
  onSubmit,
  submitDisabled = false,
}: OrbitContentFormProps) {
  const [headingTitle, setHeadingTitle] = useState(initialHeading);
  const [highlightWord, setHighlightWord] = useState(initialHighlight);
  const [students, setStudents] = useState<OrbitStudentRow[]>(() =>
    initialStudents?.length ? toRows(initialStudents) : []
  );
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const uploadLocked = uploading || saving || submitDisabled;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>, idx: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(typeof data?.error === "string" ? data.error : "Upload failed");
      }
      const url = getUploadedAssetUrl(data);
      if (!url) throw new Error("Upload response missing image URL");

      setStudents((prev) =>
        prev.map((row, i) => (i === idx ? { ...row, image: url } : row))
      );
      toast.success("Image uploaded");
    } catch (err) {
      console.error(err);
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  };

  const addStudent = useCallback(() => {
    setStudents((prev) => [
      ...prev,
      { clientId: uuidv4(), name: "", image: "" },
    ]);
  }, []);

  const removeStudent = useCallback((idx: number) => {
    setStudents((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  const onDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    setStudents((prev) => {
      const next = Array.from(prev);
      const [removed] = next.splice(result.source.index, 1);
      next.splice(result.destination!.index, 0, removed);
      return next;
    });
  };

  const updateName = (idx: number, name: string) => {
    setStudents((prev) =>
      prev.map((row, i) => (i === idx ? { ...row, name } : row))
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (saving || uploadLocked) return;

    if (!headingTitle.trim()) {
      toast.error("Add a section heading");
      return;
    }
    if (students.length === 0) {
      toast.error("Add at least one student card");
      return;
    }

    const hw = highlightWord.trim();
    if (hw && !headingTitle.includes(hw)) {
      toast.error("Highlight must be a substring of the heading");
      return;
    }

    for (const s of students) {
      if (!s.name.trim()) {
        toast.error("Each student needs a name");
        return;
      }
      if (!s.image.trim()) {
        toast.error("Each student needs an image (upload a file)");
        return;
      }
    }

    setSaving(true);
    try {
      await onSubmit({
        headingTitle: headingTitle.trim(),
        highlightWord: hw,
        students: students.map(({ name, image }) => ({
          name: name.trim(),
          image: image.trim(),
        })),
      });
    } finally {
      setSaving(false);
    }
  };

  const isCreate = mode === "create";

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-8 sm:space-y-10">
        <div
          className={cn(
            "flex flex-col gap-5 rounded-2xl border p-5 shadow-sm sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:p-6",
            isCreate
              ? "border-border/80 bg-card/80 backdrop-blur-sm dark:bg-card/50"
              : "border-border/80 bg-card"
          )}
        >
          <div className="min-w-0 flex-1 space-y-2">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              {isCreate ? "Composer" : "Editor"}
            </p>
            <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
              {mode === "edit" ? "Edit orbit strip" : "Build your orbit section"}
            </h2>
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              {isCreate
                ? "Use the steps below: copy first, then add at least one student with a portrait."
                : "Heading, optional highlight, and draggable student cards."}
            </p>
          </div>
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row sm:shrink-0">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto"
              onClick={addStudent}
              disabled={uploadLocked}
            >
              <Plus className="mr-2 size-4" />
              Add student
            </Button>
            <Button
              type="submit"
              size="lg"
              className="w-full min-w-[168px] sm:w-auto"
              disabled={uploadLocked}
            >
              {saving ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Saving…
                </span>
              ) : mode === "edit" ? (
                "Save changes"
              ) : (
                "Publish section"
              )}
            </Button>
          </div>
        </div>

        {isCreate ? (
          <div className="flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-[13px] font-bold text-primary-foreground shadow-sm">
              1
            </span>
            <span>Heading and highlight</span>
          </div>
        ) : null}

        <Card className="overflow-hidden border-border/80 shadow-md ring-1 ring-border/40">
          <CardHeader className="border-b border-border bg-muted/40 space-y-1">
            <CardTitle className="text-base sm:text-lg">Heading</CardTitle>
            <CardDescription className="text-sm">
              Shown above the orbit animation. Highlight wraps one phrase for emphasis.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5 pt-6">
            <div className="space-y-2">
              <Label htmlFor="orbit-heading">Section heading</Label>
              <Input
                id="orbit-heading"
                placeholder="e.g. Meet students who launched their careers"
                value={headingTitle}
                onChange={(e) => setHeadingTitle(e.target.value)}
                disabled={uploadLocked}
                className="h-10 text-base"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="orbit-highlight">Highlight word or phrase (optional)</Label>
              <Input
                id="orbit-highlight"
                placeholder="Exact substring of the heading"
                value={highlightWord}
                onChange={(e) => setHighlightWord(e.target.value)}
                disabled={uploadLocked}
                className="h-10"
              />
              <p className="text-xs text-muted-foreground">
                Must appear exactly inside the heading, or leave empty.
              </p>
            </div>
          </CardContent>
        </Card>

        {isCreate ? (
          <div className="flex items-center gap-3 border-t border-border/60 pt-8 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-background text-[13px] font-bold text-primary shadow-sm">
              2
            </span>
            <span>Student portraits</span>
          </div>
        ) : null}

        <div className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-lg font-semibold tracking-tight">Student cards</h3>
              <p className="text-sm text-muted-foreground">
                Drag to reorder. Images upload to Cloudinary.
              </p>
            </div>
            <Badge variant="secondary" className="shrink-0 px-3 py-1 font-normal">
              {students.length} card{students.length === 1 ? "" : "s"}
            </Badge>
          </div>

          {students.length === 0 ? (
            <Card className="border-2 border-dashed border-primary/20 bg-gradient-to-b from-muted/30 to-muted/10 shadow-none dark:from-muted/20 dark:to-transparent">
              <CardContent className="flex flex-col items-center justify-center gap-5 px-6 py-16 text-center sm:py-20">
                <div className="rounded-2xl border border-border/60 bg-card p-4 shadow-sm">
                  <ImageIcon className="size-10 text-primary/80" />
                </div>
                <div className="space-y-2">
                  <p className="text-lg font-semibold text-foreground">Add your first portrait</p>
                  <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
                    {isCreate
                      ? "Step 2 needs at least one student. Upload a tall portrait — the orbit layout is built for vertical photos."
                      : "Add portrait cards for the orbit gallery. Tall images work best."}
                  </p>
                </div>
                <Button type="button" size="lg" onClick={addStudent} disabled={uploadLocked}>
                  <Plus className="mr-2 size-4" />
                  Add first student
                </Button>
              </CardContent>
            </Card>
          ) : (
            <DragDropContext onDragEnd={onDragEnd}>
              <Droppable droppableId="orbit-students">
                {(provided) => (
                  <ul
                    {...provided.droppableProps}
                    ref={provided.innerRef}
                    className="space-y-4"
                  >
                    {students.map((student, idx) => (
                      <Draggable
                        key={student.clientId}
                        draggableId={student.clientId}
                        index={idx}
                      >
                        {(dragProvided, snapshot) => (
                          <li
                            ref={dragProvided.innerRef}
                            {...dragProvided.draggableProps}
                            className={cn(
                              "rounded-xl border border-border/80 bg-card shadow-sm transition-shadow",
                              snapshot.isDragging && "shadow-lg ring-2 ring-primary/20"
                            )}
                          >
                            <div className="flex gap-0 border-b border-border/80 bg-muted/25">
                              <button
                                type="button"
                                className="flex cursor-grab items-center justify-center border-r border-border/80 px-3 py-4 text-muted-foreground active:cursor-grabbing"
                                {...dragProvided.dragHandleProps}
                                aria-label="Drag to reorder"
                              >
                                <GripVertical className="size-5" />
                              </button>
                              <div className="flex min-w-0 flex-1 items-center justify-between gap-3 px-4 py-3">
                                <div className="flex items-center gap-2">
                                  <span className="text-sm font-semibold text-foreground">
                                    Student {idx + 1}
                                  </span>
                                  <Badge variant="outline" className="font-mono text-[10px]">
                                    #{idx + 1}
                                  </Badge>
                                </div>
                                <Button
                                  type="button"
                                  variant="ghost"
                                  size="sm"
                                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                                  onClick={() => removeStudent(idx)}
                                  disabled={uploadLocked}
                                >
                                  <Trash2 className="mr-1 size-4" />
                                  Remove
                                </Button>
                              </div>
                            </div>
                            <div className="space-y-4 p-4 sm:p-5">
                              <div className="space-y-2">
                                <Label htmlFor={`stu-name-${student.clientId}`}>Name</Label>
                                <Input
                                  id={`stu-name-${student.clientId}`}
                                  placeholder="Full name"
                                  value={student.name}
                                  onChange={(e) => updateName(idx, e.target.value)}
                                  disabled={uploadLocked}
                                  className="h-10"
                                />
                              </div>
                              <Separator />
                              <div className="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-end">
                                <div className="space-y-2">
                                  <Label htmlFor={`stu-file-${student.clientId}`}>
                                    Portrait image
                                  </Label>
                                  <input
                                    id={`stu-file-${student.clientId}`}
                                    type="file"
                                    accept="image/*"
                                    disabled={uploadLocked}
                                    onChange={(e) => handleImageUpload(e, idx)}
                                    className="h-10 w-full cursor-pointer rounded-md border border-input bg-background px-2 text-sm file:mr-3 file:cursor-pointer file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
                                  />
                                  <p className="text-xs text-muted-foreground">
                                    Recommended <span className="font-medium">600 × 800 px</span> portrait.
                                  </p>
                                </div>
                                {student.image ? (
                                  <div className="flex shrink-0 justify-end sm:justify-start">
                                    <button
                                      type="button"
                                      onClick={() => setPreviewUrl(student.image)}
                                      className="group relative overflow-hidden rounded-lg border border-border bg-muted"
                                    >
                                      <img
                                        src={student.image}
                                        alt=""
                                        className="h-28 w-20 object-cover transition-transform group-hover:scale-105"
                                      />
                                      <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                                        <Eye className="size-5 text-white" />
                                      </span>
                                    </button>
                                  </div>
                                ) : null}
                              </div>
                            </div>
                          </li>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </ul>
                )}
              </Droppable>
            </DragDropContext>
          )}
        </div>
      </form>

      <Dialog open={!!previewUrl} onOpenChange={(o) => !o && setPreviewUrl(null)}>
        <DialogContent className="max-w-lg border-border/80 p-0 overflow-hidden sm:max-w-md">
          <DialogHeader className="sr-only">
            <DialogTitle>Image preview</DialogTitle>
          </DialogHeader>
          {previewUrl ? (
            <img
              src={previewUrl}
              alt=""
              className="max-h-[85vh] w-full object-contain bg-muted"
            />
          ) : null}
        </DialogContent>
      </Dialog>
    </>
  );
}
