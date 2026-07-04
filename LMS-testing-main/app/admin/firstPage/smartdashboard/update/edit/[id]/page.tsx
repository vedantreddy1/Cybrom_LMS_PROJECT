'use client';

import React, { useEffect, useState } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import axios from 'axios';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';

type Content = {
  title: string;
  description: string;
  image: File | null;
  imageUrl?: string;
  preview?: string; // FOR NEW IMAGE PREVIEW
};

type SmartDashboardForm = {
  // slug: string;
  title: string;
  description: string;
  contents: Content[];
};

export default function SmartDashboardUpdatePage() {
  const { id } = useParams();
  const router = useRouter();
  const api = process.env.NEXT_PUBLIC_BASE_URL || 'https://cybrom.com';
  const [loading, setLoading] = useState(true);

  const { register, control, handleSubmit, setValue, getValues, watch, reset } =
    useForm<SmartDashboardForm>({
      defaultValues: {
        // slug: '',
        title: '',
        description: '',
        contents: [{ title: '', description: '', image: null }],
      },
    });

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: 'contents',
  });

  const watchedContents = watch('contents');

  // LOAD EXISTING DASHBOARD
  const loadDashboard = async () => {
    try {
      const res = await axios.get(`${api}/api/smartdashboard/${id}`);
      const data = res.data.data;

      if (!data) throw new Error('Dashboard not found');

      const contents = data.contents.map((c: any) => ({
        title: c.title,
        description: c.description,
        image: null,
        imageUrl: c.image, // backend stored URL
        preview: '', 
      }));

      reset({
        // slug: data.slug,
        title: data.title,
        description: data.description,
        contents,
      });
    } catch (err) {
      toast.error('Failed to load dashboard');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  // SUBMIT HANDLER
  const onSubmit = async (data: SmartDashboardForm) => {
    const formData = new FormData();

    // formData.append('slug', data.slug);
    formData.append('title', data.title);
    formData.append('description', data.description);

    data.contents.forEach((item, i) => {
      formData.append(`contents[${i}][title]`, item.title);
      formData.append(`contents[${i}][description]`, item.description);

      if (item.image) {
        formData.append(`contents[${i}][image]`, item.image);
      }

      // send old image url so backend can keep old image
      if (!item.image && item.imageUrl) {
        formData.append(`contents[${i}][imageUrl]`, item.imageUrl);
      }
    });

    try {
      setLoading(true);

      await axios.patch(`${api}/api/smartdashboard/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      toast.success("Dashboard updated successfully!");
      router.push('/admin/firstPage/smartdashboard');

    } catch (err) {
      toast.error("Failed to update dashboard");
    }

    setLoading(false);
  };

  if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <section className="p-3 space-y-3">
      <Card>
        <CardHeader>
          <Button className="w-fit">
            <Link href="/admin/firstPage/smartdashboard">See Smart-Dashboards</Link>
          </Button>
        </CardHeader>
      </Card>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Update Smart Dashboard</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            
            {/* SLUG */}
            {/* <Controller
              control={control}
              name="slug"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Slug" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="Java">Java</SelectItem>
                      <SelectItem value="Python">Python</SelectItem>
                      <SelectItem value="Mern">Mern</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              )}
            /> */}

            <div>
              <Label>Title</Label>
              <Input {...register("title", { required: true })} />
            </div>

            <div>
              <Label>Description</Label>
              <Textarea {...register("description", { required: true })} />
            </div>

            {/* CONTENTS */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Contents</h2>

              {fields.map((field, index) => (
                <Card key={field.id} className="p-4 space-y-3 border">

                  <Label>Title</Label>
                  <Input {...register(`contents.${index}.title` as const)} />

                  <Label>Description</Label>
                  <Textarea {...register(`contents.${index}.description` as const)} />

                  <Label>Image</Label>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      const current = getValues("contents");

                      current[index].image = file;
                      current[index].preview = file ? URL.createObjectURL(file) : "";
                      setValue("contents", [...current]);
                    }}
                  />

                  {/* SHOW NEW IMAGE PREVIEW */}
                  {watchedContents[index]?.preview && (
                    <Image
                      src={watchedContents[index].preview!}
                      alt="New Image"
                      width={120}
                      height={120}
                      className="mt-2 border"
                    />
                  )}

                  {/* SHOW OLD IMAGE IF NO NEW IMAGE SELECTED */}
                  {!watchedContents[index]?.preview &&
                    watchedContents[index]?.imageUrl && (
                      <Image
                        src={watchedContents[index].imageUrl!}
                        alt="Old Image"
                        width={120}
                        height={120}
                        className="mt-2 border"
                      />
                    )}

                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => remove(index)}
                  >
                    Remove Content
                  </Button>
                </Card>
              ))}

              <Button
                type="button"
                onClick={() => append({ title: "", description: "", image: null })}
              >
                + Add Content
              </Button>
            </div>

            <div className="flex justify-end">
              <Button type="submit">
                {loading ? "Updating..." : "Update Smartdashboard"}
              </Button>
            </div>

          </CardContent>
        </Card>
      </form>
    </section>
  );
}
