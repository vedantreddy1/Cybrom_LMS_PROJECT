'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { programSchema } from '@/schemas/program-schema';
import { z } from 'zod';
import { slugify } from '@/utils/slugify';
import { toast } from 'sonner';

import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Plus, Trash, GripVertical } from 'lucide-react';
import { cn } from '@/lib/utils';

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Swal from 'sweetalert2';
import { getUploadedAssetUrl } from '@/lib/upload-response';

type FormData = z.infer<typeof programSchema>;

/** Map API / legacy fields so course type logo URL binds to `imageUrl` */
function normalizeProgramFromApi(raw: Record<string, unknown>): FormData {
  const subprograms = raw.subprograms;
  if (!Array.isArray(subprograms)) return raw as FormData;
  return {
    ...(raw as object),
    subprograms: subprograms.map((sp: Record<string, unknown>) => {
      const types = sp.types;
      if (!Array.isArray(types)) return sp;
      return {
        ...sp,
        types: types.map((t: Record<string, unknown>) => {
          let imageUrl = '';
          if (typeof t.imageUrl === 'string' && t.imageUrl.trim() !== '') imageUrl = t.imageUrl.trim();
          else if (typeof t.image_url === 'string' && t.image_url.trim() !== '') imageUrl = t.image_url.trim();
          else if (typeof t.image === 'string' && t.image.trim() !== '') imageUrl = t.image.trim();
          return { ...t, imageUrl };
        }),
      };
    }),
  } as FormData;
}

export default function EditProgramForm() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const [pageLoading, setPageLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(programSchema),
    defaultValues: {
      title: '',
      slug: '',
      description: '',
      subprograms: [],
    },
  });

  const { fields: subprograms, append: addSub, remove: removeSub, move: moveSub } = useFieldArray({
    control: form.control,
    name: 'subprograms',
  });

  useEffect(() => {
    if (!slug) return;

    const fetchProgram = async () => {
      try {
        const res = await fetch(`/api/programs/${slug}`);
        const data = await res.json();

        if (!res.ok) {
          toast.error(data?.error || 'Failed to fetch program');
          return;
        }

        form.reset(normalizeProgramFromApi(data));
      } catch (err) {
        console.error(err);
        toast.error('Error loading program');
      } finally {
        setPageLoading(false);
      }
    };

    fetchProgram();
  }, [slug, form]);

  const onSubmit = async (data: FormData) => {
    try {
      setSaving(true);

      data.slug = slugify(data.title);
      data.subprograms?.forEach((sub) => {
        sub.slug = slugify(sub.title);
        sub.types?.forEach((type) => {
          type.slug = slugify(type.title);
        });
      });

      const res = await fetch(`/api/programs/${slug}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        toast.success('✅ Program updated successfully!');
        router.push('/admin/programs');
      } else {
        const error = await res.json();
        toast.error(`❌ ${error?.message || 'Update failed'}`);
      }
    } catch (err) {
      console.error(err);
      toast.error('Unexpected error');
    } finally {
      setSaving(false);
    }
  };

  const sensors = useSensors(useSensor(PointerSensor));

  const handleSubprogramDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    if (active.id !== over.id) {
      const oldIndex = subprograms.findIndex((s) => s.id === active.id);
      const newIndex = subprograms.findIndex((s) => s.id === over.id);
      moveSub(oldIndex, newIndex);
    }
  };

  return (
    <div className="space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Edit program
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Update details, subprograms, and course types. Drag handles reorder lists. Slugs refresh when you
          save.
        </p>
        {slug ? (
          <p className="font-mono text-xs text-muted-foreground">
            URL segment: <span className="text-foreground">{slug}</span>
          </p>
        ) : null}
      </header>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className={cn('space-y-8', pageLoading && 'pointer-events-none opacity-60')}
        >
          {pageLoading ? (
            <div className="rounded-lg border border-border bg-muted/50 px-4 py-3 text-sm text-muted-foreground">
              Loading program…
            </div>
          ) : null}

          <section className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm">
            <div className="border-b border-border bg-muted/50 px-4 py-3 sm:px-6">
              <p className="text-sm font-medium text-foreground">Program details</p>
              <p className="text-xs text-muted-foreground">Title and description shown on listings.</p>
            </div>
            <div className="space-y-5 px-4 py-6 sm:px-6">
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Program title</FormLabel>
                    <FormControl>
                      <Input placeholder="Program title" {...field} className="h-10" disabled={pageLoading} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Program description"
                        {...field}
                        className="min-h-[120px] resize-y"
                        disabled={pageLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </section>

          <section className="space-y-4">
            <div className="space-y-1">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">Subprograms</h2>
              <p className="text-sm text-muted-foreground">
                Drag the grip on each card to change order. Types inside each subprogram can also be reordered.
              </p>
            </div>

            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleSubprogramDragEnd}>
              <SortableContext items={subprograms.map((s) => s.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-5">
                  {subprograms.map((sub, subIndex) => (
                    <SortableSubprogram
                      key={sub.id}
                      sub={sub}
                      subIndex={subIndex}
                      form={form}
                      removeSub={removeSub}
                    />
                  ))}
                </div>
              </SortableContext>
            </DndContext>

            <Button
              type="button"
              variant="outline"
              className="w-full border-primary/25 bg-primary/[0.06] text-foreground hover:bg-primary/10 sm:w-auto dark:bg-primary/10 dark:hover:bg-primary/15"
              onClick={() =>
                addSub({
                  title: '',
                  slug: '',
                  description: '',
                  imageUrl: '',
                  bgColor: '#ffffff',
                  buttonText: 'Learn More',
                  types: [],
                })
              }
            >
              <Plus className="mr-1.5 size-4" />
              Add subprogram
            </Button>
          </section>

          <Separator />

          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <Button type="submit" size="lg" className="w-full sm:w-auto sm:min-w-[180px]" disabled={saving || pageLoading}>
              {saving ? 'Saving…' : 'Update program'}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}

function SubprogramTypes({ control, subIndex }: { control: any; subIndex: number }) {
  const { fields, append, remove, move } = useFieldArray({
    control,
    name: `subprograms.${subIndex}.types`,
  });

  const sensors = useSensors(useSensor(PointerSensor));

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over) return;
    if (active.id !== over.id) {
      const oldIndex = fields.findIndex((f) => f.id === active.id);
      const newIndex = fields.findIndex((f) => f.id === over.id);
      move(oldIndex, newIndex);
    }
  };

  return (
    <fieldset className="rounded-lg border border-dashed border-primary/25 bg-primary/[0.04] p-4 sm:p-5 dark:border-primary/30 dark:bg-primary/[0.06]">
      <legend className="px-1 text-sm font-semibold">
        <span className="text-primary">Course types</span>
        <span className="ml-2 text-xs font-normal text-muted-foreground">(drag to reorder)</span>
      </legend>
      <p className="mb-4 text-xs text-muted-foreground">
        Individual courses under this subprogram. Slugs are regenerated when you save.
      </p>

      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={fields.map((f) => f.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-4">
            {fields.map((field, i) => (
              <SortableTypeRow
                key={field.id}
                field={field}
                index={i}
                control={control}
                remove={remove}
                subIndex={subIndex}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>

      <Button
        type="button"
        size="sm"
        variant="outline"
        onClick={() => append({ title: '', urlslug: '', description: '', imageUrl: '' })}
        className="mt-4 border-border hover:bg-muted/60"
      >
        <Plus className="mr-1.5 size-4" /> Add type
      </Button>
    </fieldset>
  );
}

function SortableSubprogram({ sub, subIndex, form, removeSub }: any) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: sub.id });
  const style = { transform: CSS.Transform.toString(transform), transition };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="rounded-xl border border-border bg-muted/30 p-4 shadow-sm ring-1 ring-border/50 sm:p-6 dark:bg-muted/20"
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            className="touch-none rounded-md border border-border bg-muted/80 p-2 text-muted-foreground shadow-sm hover:bg-muted hover:text-foreground dark:bg-muted/50"
            {...listeners}
            aria-label="Drag to reorder subprogram"
          >
            <GripVertical className="size-4" />
          </button>
          <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
            Subprogram {subIndex + 1}
          </span>
        </div>
        <Button
          type="button"
          variant="destructive"
          size="sm"
          disabled={sub.deleting}
          onClick={async (e) => {
            e.stopPropagation();
            const result = await Swal.fire({
              title: 'Are you sure?',
              text: 'This subprogram will be deleted permanently!',
              icon: 'warning',
              showCancelButton: true,
              confirmButtonText: 'Yes, delete it!',
              cancelButtonText: 'Cancel',
            });

            if (result.isConfirmed) {
              sub.deleting = true;
              removeSub(subIndex);
              Swal.fire('Deleted!', 'Subprogram has been deleted.', 'success');
            }
          }}
        >
          <Trash className="mr-1.5 size-4" />
          Remove
        </Button>
      </div>

      <div className="space-y-5">
        <FormField
          control={form.control}
          name={`subprograms.${subIndex}.title`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input {...field} placeholder="Subprogram title" className="h-10" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name={`subprograms.${subIndex}.description`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Description</FormLabel>
              <FormControl>
                <Textarea {...field} placeholder="Subprogram description" className="min-h-[88px] resize-y" />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name={`subprograms.${subIndex}.imageUrl`}
          render={({ field }) => (
            <FormItem>
              <FormLabel>Cover image</FormLabel>
              <FormControl>
                <div className="flex flex-col gap-3">
                  <Input
                    type="file"
                    accept="image/*"
                    className="h-10 cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const formData = new FormData();
                      formData.append('file', file);
                      try {
                        const res = await fetch('/api/upload', { method: 'POST', body: formData });
                        if (!res.ok) throw new Error('Upload failed');
                        const payload = await res.json();
                        const url = getUploadedAssetUrl(payload);
                        if (url) {
                          field.onChange(url);
                          toast.success('✅ Image uploaded!');
                        } else {
                          toast.error('❌ Upload response missing image URL');
                        }
                      } catch {
                        toast.error('❌ Upload failed');
                      }
                    }}
                  />
                  {typeof field.value === 'string' && field.value.trim() !== '' && (
                    <img
                      src={field.value.trim()}
                      alt="Subprogram cover preview"
                      className="size-28 rounded-lg border border-border object-cover ring-1 ring-border/60"
                    />
                  )}
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField
            control={form.control}
            name={`subprograms.${subIndex}.bgColor`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Background color</FormLabel>
                <FormControl>
                  <div className="flex h-10 items-center gap-3 rounded-lg border border-border bg-background px-2 shadow-inner dark:bg-muted/40">
                    <Input type="color" {...field} className="h-8 w-14 cursor-pointer border-0 bg-transparent p-0" />
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">{field.value}</span>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name={`subprograms.${subIndex}.buttonText`}
            render={({ field }) => (
              <FormItem>
                <FormLabel>Button label</FormLabel>
                <FormControl>
                  <Input {...field} placeholder="Learn More" className="h-10" />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <SubprogramTypes control={form.control} subIndex={subIndex} />
      </div>
    </div>
  );
}

function SortableTypeRow({ field, index, control, remove, subIndex }: any) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({
    id: field.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className="rounded-lg border border-border bg-card p-3 shadow-sm sm:p-4"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
        <div className="flex items-start justify-center pt-1 lg:col-span-1">
          <button
            type="button"
            className="touch-none shrink-0 rounded-md border border-border bg-muted/80 p-2 text-muted-foreground hover:bg-muted hover:text-foreground dark:bg-muted/50"
            {...listeners}
            aria-label="Drag to reorder type"
          >
            <GripVertical className="size-4" />
          </button>
        </div>

        <div className="space-y-2 lg:col-span-3">
          <Label className="text-xs text-muted-foreground" htmlFor={`edit-type-title-${subIndex}-${index}`}>
            Type title
          </Label>
          <Input
            id={`edit-type-title-${subIndex}-${index}`}
            {...control.register(`subprograms.${subIndex}.types.${index}.title`)}
            placeholder="Course name"
            className="h-10"
          />
        </div>

        <div className="space-y-2 lg:col-span-3">
          <Label className="text-xs text-muted-foreground" htmlFor={`edit-type-slug-${subIndex}-${index}`}>
            URL slug
          </Label>
          <Input
            id={`edit-type-slug-${subIndex}-${index}`}
            {...control.register(`subprograms.${subIndex}.types.${index}.urlslug`)}
            placeholder="url-slug"
            className="h-10 font-mono text-sm"
          />
        </div>

        <div className="space-y-2 lg:col-span-5">
          <FormField
            control={control}
            name={`subprograms.${subIndex}.types.${index}.imageUrl`}
            render={({ field }) => {
              const previewUrl =
                typeof field.value === "string" ? field.value.trim() : "";
              return (
                <FormItem>
                  <FormLabel className="text-xs text-muted-foreground">Logo</FormLabel>
                  <FormControl>
                    <div className="flex flex-col gap-3">
                      <Input
                        type="file"
                        accept="image/*"
                        className="h-10 w-full cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;

                          const formData = new FormData();
                          formData.append("file", file);

                          try {
                            const res = await fetch("/api/upload", {
                              method: "POST",
                              body: formData,
                            });

                            if (!res.ok) throw new Error("Upload failed");

                            const payload = await res.json();
                            const url = getUploadedAssetUrl(payload);
                            if (url) {
                              field.onChange(url);
                              toast.success("Image uploaded!");
                            } else {
                              toast.error("Upload response missing image URL");
                            }
                          } catch {
                            toast.error("Upload failed");
                          }
                        }}
                      />
                      {previewUrl !== "" && (
                        <div className="flex flex-wrap items-center gap-3">
                          <img
                            src={previewUrl}
                            alt="Type logo preview"
                            className="size-20 shrink-0 rounded-md border border-border object-cover ring-1 ring-border/50"
                          />
                          <Button type="button" variant="outline" size="sm" onClick={() => field.onChange("")}>
                            Remove logo
                          </Button>
                        </div>
                      )}
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              );
            }}
          />
        </div>

        <div className="space-y-2 lg:col-span-10">
          <Label className="sr-only" htmlFor={`edit-type-desc-${subIndex}-${index}`}>
            Description
          </Label>
          <Input
            id={`edit-type-desc-${subIndex}-${index}`}
            {...control.register(`subprograms.${subIndex}.types.${index}.description`)}
            placeholder="Short description"
            className="h-10"
          />
        </div>

        <div className="flex justify-end lg:col-span-2 lg:justify-center">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              remove(index);
            }}
            className="text-destructive hover:bg-destructive/10 hover:text-destructive"
            aria-label="Remove type"
          >
            <Trash className="size-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
