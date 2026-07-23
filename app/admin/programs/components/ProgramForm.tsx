// app/admin/programs/components/ProgramForm.tsx
"use client";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash } from "lucide-react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { programSchema } from "@/schemas/program-schema";
import { slugify } from "@/utils/slugify";
import { toast } from "sonner";
import { useState } from "react";
import type { z } from "zod";

type FormData = z.infer<typeof programSchema>;

export default function ProgramForm({
  defaultValues,
  onSubmit,
}: {
  defaultValues?: FormData;
  onSubmit: (data: FormData) => Promise<void>;
}) {
  const form = useForm<FormData>({
    resolver: zodResolver(programSchema),
    defaultValues: defaultValues || { title: "", slug: "", description: "", subprograms: [] },
  });
  const { fields, append, remove } = useFieldArray({ control: form.control, name: "subprograms" });
  const [loading, setLoading] = useState(false);

  const handle = async (data: FormData) => {
    data.slug = slugify(data.title);
    data.subprograms?.forEach((sub) => {
      sub.slug = slugify(sub.title);
      sub.types?.forEach((type) => (type.slug = slugify(type.title)));
    });
    try {
      setLoading(true);
      await onSubmit(data);
      toast.success("Saved successfully");
      form.reset();
    } catch {
      toast.error("Error saving. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handle)} className="space-y-6 p-6 bg-white rounded-md shadow max-w-3xl mx-auto">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Program Title</FormLabel>
              <FormControl>
                <Input placeholder="Title" {...field} />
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
                <Textarea placeholder="Description" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="space-y-4">
          <h3>Subprograms</h3>
          {fields.map((sub, idx) => (
            <div key={sub.id} className="p-4 border rounded bg-gray-50 space-y-2">
              <FormField
                control={form.control}
                name={`subprograms.${idx}.title`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subprogram Title</FormLabel>
                    <FormControl><Input {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name={`subprograms.${idx}.description`}
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Subprogram Description</FormLabel>
                    <FormControl><Textarea {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="flex justify-end">
                <Button variant="destructive" size="sm" onClick={() => remove(idx)}>
                  <Trash className="w-4 h-4 mr-1" /> Remove
                </Button>
              </div>
            </div>
          ))}
          <Button type="button" variant="secondary" onClick={() => append({ title: "", slug: "", description: "", types: [] })}>
            <Plus className="w-4 h-4 mr-1" /> Add Subprogram
          </Button>
        </div>
        <Button type="submit" disabled={loading} variant="default" className="w-full">
          {loading ? "Saving..." : "Submit Program"}
        </Button>
      </form>
    </Form>
  );
}
