'use client';

import * as XLSX from 'xlsx';
import Papa from 'papaparse';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { programSchema } from '@/schemas/program-schema';
import { z } from 'zod';
import { slugify } from '@/utils/slugify';
import { toast } from 'sonner';
import {
  Form, FormField, FormItem, FormLabel, FormControl, FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Plus, Trash, Download, Upload } from 'lucide-react';
import { useState, useRef } from 'react';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { getUploadedAssetUrl } from '@/lib/upload-response';

type FormData = z.infer<typeof programSchema>;

export default function CreateProgramForm() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  const form = useForm<FormData>({
    resolver: zodResolver(programSchema),
    defaultValues: {
      title: '',
      slug: '',
      description: '',
      subprograms: [],
    },
  });

  const {
    fields: subprograms,
    append: addSub,
    remove: removeSub,
  } = useFieldArray({
    control: form.control,
    name: 'subprograms',
  });

  const onSubmit = async (data: FormData) => {
    try {


      setLoading(true);

      // Slugify main program
      data.slug = slugify(data.title);

      // Slugify subprograms and types
      data.subprograms?.forEach((sub) => {
        sub.slug = slugify(sub.title);
        sub.types?.forEach((type) => {
          type.slug = slugify(type.title);
        });
      });

      const res = await fetch('/api/programs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const responseData = await res.json();

      if (res.ok) {
        toast.success('✅ Program created successfully!');
        form.reset();
      } else {
        // Show specific error from server if available
        toast.error(`❌ ${responseData?.error || 'Failed to create program'}`);
      }
    } catch (err) {
      toast.error('🚨 Unexpected error');

    } finally {
      setLoading(false);
    }
  };


  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase();

    if (ext === 'csv') {
      Papa.parse(file, {
        header: true,
        complete: (result: Papa.ParseResult<any>) => {
          const { programTitle, programDescription, subprograms, added, skipped } = processFlatCSV(result.data);
          if (programTitle && programDescription) {
            form.setValue('title', programTitle);
            form.setValue('description', programDescription);
          }
          form.setValue('subprograms', subprograms);
          toast.success(`📥 ${added} added, ⚠️ ${skipped} skipped`);
        },
      });
    } else {
      const reader = new FileReader();
      reader.onload = (e) => {
        const wb = XLSX.read(e.target?.result, { type: 'binary' });
        const ws = wb.Sheets[wb.SheetNames[0]];
        const json = XLSX.utils.sheet_to_json(ws);
        const { programTitle, programDescription, subprograms, added, skipped } = processFlatCSV(json as any[]);
        if (programTitle && programDescription) {
          form.setValue('title', programTitle);
          form.setValue('description', programDescription);
        }
        form.setValue('subprograms', subprograms);
        toast.success(`📥 ${added} added, ⚠️ ${skipped} skipped`);
      };
      reader.readAsBinaryString(file);
    }
  };

  const processFlatCSV = (rows: any[]) => {
    const grouped = new Map();
    let programTitle = '';
    let programDescription = '';
    let added = 0;
    let skipped = 0;

    for (const row of rows) {
      const pTitle = row['Program Title']?.trim();
      const pDesc = row['Program Description']?.trim();
      const subTitle = row['Subprogram Title']?.trim();
      const subDesc = row['Subprogram Description']?.trim();
      const typeTitle = row['Type Title']?.trim();
      const typeDesc = row['Type Description']?.trim();
      const subImageUrl = row['Subprogram Image URL']?.trim();
      const subBgColor = row['Subprogram Background Color']?.trim();
      const subButtonText = row['Subprogram Button Text']?.trim();

      if (!programTitle && pTitle) programTitle = pTitle;
      if (!programDescription && pDesc) programDescription = pDesc;

      if (!subTitle) {
        skipped++;
        continue;
      }

      if (!grouped.has(subTitle)) {
        grouped.set(subTitle, {
          title: subTitle,
          description: subDesc || '',
          slug: '',
          imageUrl: subImageUrl || '',
          bgColor: subBgColor || '#ffffff',
          buttonText: subButtonText || 'Learn More',
          types: [],
        });
      }

      if (typeTitle) {
        grouped.get(subTitle).types.push({
          title: typeTitle,
          description: typeDesc || '',
          slug: '',
        });
      }

      added++;
    }

    return {
      programTitle,
      programDescription,
      subprograms: Array.from(grouped.values()),
      added,
      skipped,
    };
  };

  const downloadSampleCSV = () => {
    const headers = [
      ['Program Title', 'Program Description', 'Subprogram Title', 'Subprogram Description', 'Type Title', 'Type Description'],
      ['Web Dev Program', 'A full web development course', 'Frontend', 'Covers UI', 'React', 'React framework'],
      ['', '', 'Backend', 'Handles server', 'Node.js', 'Server-side JS'],
    ];
    const csv = Papa.unparse(headers);
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample-program-upload.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="space-y-8"
      >
        <section
          className={cn(
            'overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-sm'
          )}
        >
          <div className="flex flex-col gap-4 border-b border-border bg-muted/50 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div className="space-y-0.5">
              <p className="text-sm font-medium text-foreground">Bulk import</p>
              <p className="text-xs text-muted-foreground">
                Upload CSV or Excel. Column names must match the sample file.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button
                variant="outline"
                size="sm"
                type="button"
                className="border-border bg-background hover:bg-muted/80"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload className="mr-1.5 size-4" />
                Upload file
              </Button>
              <Button
                variant="outline"
                size="sm"
                type="button"
                className="border-border bg-background hover:bg-muted/80"
                onClick={downloadSampleCSV}
              >
                <Download className="mr-1.5 size-4" />
                Sample CSV
              </Button>
              <input type="file" accept=".csv,.xlsx,.xls" onChange={handleFileUpload} ref={fileInputRef} hidden />
            </div>
          </div>

          <div className="space-y-5 px-4 py-6 sm:px-6">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Program title</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g. Full Stack Web Development" {...field} className="h-10" />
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
                  <FormLabel>Program description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Overview shown on listings and course pages"
                      {...field}
                      className="min-h-[120px] resize-y"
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
              Optional sections inside this program. Each can include multiple course types (below).
            </p>
          </div>

          <div className="space-y-5">
            {subprograms.map((sub, subIndex) => (
              <div
                key={sub.id}
                className="rounded-xl border border-border bg-muted/30 p-4 shadow-sm ring-1 ring-border/50 sm:p-6 dark:bg-muted/20"
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
                  <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-semibold uppercase tracking-wide text-primary">
                    Subprogram {subIndex + 1}
                  </span>
                </div>

                <div className="space-y-5">
                  <FormField
                    control={form.control}
                    name={`subprograms.${subIndex}.title`}
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Title</FormLabel>
                        <FormControl>
                          <Input placeholder="Subprogram title" {...field} className="h-10" />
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
                          <Textarea placeholder="Describe this track" {...field} className="min-h-[88px] resize-y" />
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
                                formData.append("file", file);

                                const res = await fetch("/api/upload", {
                                  method: "POST",
                                  body: formData,
                                });

                                if (res.ok) {
                                  const payload = await res.json();
                                  const url = getUploadedAssetUrl(payload);
                                  if (url) {
                                    field.onChange(url);
                                    toast.success("✅ Image uploaded successfully!");
                                  } else {
                                    toast.error("❌ Upload response missing image URL");
                                  }
                                } else {
                                  toast.error("❌ Failed to upload image");
                                }
                              }}
                            />
                            {typeof field.value === "string" && field.value.trim() !== "" && (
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
                              <Input
                                type="color"
                                {...field}
                                className="h-8 w-14 cursor-pointer border-0 bg-transparent p-0"
                              />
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
                            <Input placeholder="Learn more" {...field} className="h-10" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <SubprogramTypes control={form.control} subIndex={subIndex} />

                  <div className="flex justify-end border-t border-border/50 pt-4">
                    <Button type="button" variant="destructive" size="sm" onClick={() => removeSub(subIndex)}>
                      <Trash className="mr-1.5 size-4" />
                      Remove subprogram
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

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
          <Button type="submit" size="lg" className="w-full sm:w-auto sm:min-w-[180px]" disabled={loading}>
            {loading ? 'Submitting…' : 'Submit program'}
          </Button>
        </div>
      </form>
    </Form>

  );
}

function SubprogramTypes({ control, subIndex }: { control: any; subIndex: number }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `subprograms.${subIndex}.types`,
  });

  return (
    <fieldset className="rounded-lg border border-dashed border-primary/25 bg-primary/[0.04] p-4 sm:p-5 dark:border-primary/30 dark:bg-primary/[0.06]">
      <legend className="px-1 text-sm font-semibold text-foreground">
        <span className="text-primary">Course types</span>
      </legend>
      <p className="mb-4 text-xs text-muted-foreground">
        Individual courses or modules under this subprogram (slug is generated on save).
      </p>

      <div className="space-y-4">
        {fields.map((field, i) => (
          <div
            key={field.id}
            className="rounded-lg border border-border bg-card p-3 shadow-sm sm:p-4"
          >
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
              <div className="space-y-2 lg:col-span-4">
                <Label className="text-xs text-muted-foreground" htmlFor={`type-title-${subIndex}-${i}`}>
                  Type title
                </Label>
                <Input
                  id={`type-title-${subIndex}-${i}`}
                  {...control.register(`subprograms.${subIndex}.types.${i}.title`)}
                  placeholder="Course name"
                  className="h-10"
                />
              </div>

              <div className="space-y-2 lg:col-span-3">
                <Label className="text-xs text-muted-foreground" htmlFor={`type-slug-${subIndex}-${i}`}>
                  URL slug
                </Label>
                <Input
                  id={`type-slug-${subIndex}-${i}`}
                  {...control.register(`subprograms.${subIndex}.types.${i}.urlslug`)}
                  placeholder="react-basics"
                  className="h-10 font-mono text-sm"
                />
              </div>

              <div className="space-y-2 lg:col-span-5">
                <FormField
                  control={control}
                  name={`subprograms.${subIndex}.types.${i}.imageUrl`}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs text-muted-foreground">Logo</FormLabel>
                      <FormControl>
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                          <Input
                            type="file"
                            accept="image/*"
                            className="h-10 flex-1 cursor-pointer file:mr-3 file:rounded-md file:border-0 file:bg-primary/10 file:px-3 file:py-1.5 file:text-sm file:font-medium file:text-primary"
                            onChange={async (e) => {
                              const file = e.target.files?.[0];
                              if (!file) return;
                              const formData = new FormData();
                              formData.append("file", file);

                              const res = await fetch("/api/upload", {
                                method: "POST",
                                body: formData,
                              });

                              if (res.ok) {
                                const payload = await res.json();
                                const url = getUploadedAssetUrl(payload);
                                if (url) {
                                  field.onChange(url);
                                  toast.success("✅ Image uploaded successfully!");
                                } else {
                                  toast.error("❌ Upload response missing image URL");
                                }
                              } else {
                                toast.error("❌ Failed to upload image");
                              }
                            }}
                          />
                          {typeof field.value === "string" && field.value.trim() !== "" && (
                            <img
                              src={field.value.trim()}
                              alt="Type logo preview"
                              className="size-20 shrink-0 rounded-md border border-border object-cover ring-1 ring-border/50"
                            />
                          )}
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="space-y-2 lg:col-span-10">
                <Label className="sr-only" htmlFor={`type-description-${subIndex}-${i}`}>
                  Description
                </Label>
                <Input
                  id={`type-description-${subIndex}-${i}`}
                  {...control.register(`subprograms.${subIndex}.types.${i}.description`)}
                  placeholder="Short description"
                  className="h-10"
                />
              </div>

              <div className="flex justify-end lg:col-span-2 lg:justify-center">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  onClick={() => remove(i)}
                  className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                  aria-label="Remove type"
                >
                  <Trash className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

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
