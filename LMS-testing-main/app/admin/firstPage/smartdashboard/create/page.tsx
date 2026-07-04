'use client';

import React, { useState } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import Image from 'next/image';
import axios from 'axios';
import { toast } from 'sonner';
import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import Link from 'next/link';
import DownloadCSVButton from '../components/csvfilecreator/page';
import { useRouter } from 'next/navigation';

type Content = {
  title: string;
  description: string;
  image: File | null;
  imageUrl?: string;
};

type SmartDashboardForm = {
  // slug: string;
  title: string;
  description: string;
  contents: Content[];
};

export default function SmartDashboardFormPage() {
  const {
    register,
    control,
    handleSubmit,
    setValue,
    getValues,
    watch,
    reset,
  } = useForm<SmartDashboardForm>({
    defaultValues: {
      // slug: '',
      title: '',
      description: '',
      contents: [{ title: '', description: '', image: null }],
    },
  });

  const [loading, setLoading] = useState(false)

  const { fields, append, remove, replace } = useFieldArray({
    control,
    name: 'contents',
  });

  const api = process.env.NEXT_PUBLIC_BASE_URL || 'https://cybrom.com';

  const watchedContents = watch('contents');
  const router = useRouter();
  const onSubmit = async (data: SmartDashboardForm) => {
    const formData = new FormData();
    // formData.append('slug', data.slug);
    formData.append('title', data.title);
    formData.append('description', data.description);

    data.contents.forEach((item, index) => {
      formData.append(`contents[${index}][title]`, item.title);
      formData.append(`contents[${index}][description]`, item.description);
      if (item.image) formData.append(`contents[${index}][image]`, item.image);
    });

    try {
      setLoading(true);
      await axios.post(`${api}/api/smartdashboard`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      toast.success('Smart Dashboard saved successfully!');
      reset();
      router.push('/admin/firstPage/smartdashboard');
    } catch (err) {
      console.error(err);
      toast.error('Failed to save Smart Dashboard.');
    }
    setLoading(false)
  };

  // ✅ Handle CSV/Excel Upload and Fill Form
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const ext = file.name.split('.').pop()?.toLowerCase();
    const reader = new FileReader();

    reader.onload = (event) => {
      const content = event.target?.result;
      if (!content) return;

      let data: any[] = [];

      try {
        if (ext === 'csv') {
          const parsed = Papa.parse(content.toString(), { header: true });
          data = parsed.data as any[];
        } else if (ext === 'xlsx' || ext === 'xls') {
          const workbook = XLSX.read(content, { type: 'binary' });
          const sheetName = workbook.SheetNames[0];
          const sheet = workbook.Sheets[sheetName];
          data = XLSX.utils.sheet_to_json(sheet);
        } else {
          toast.error('Unsupported file type');
          return;
        }

        if (!data || data.length === 0) return;

        // Fill form with first dashboard entry
        const first = data[0];

        // Map contents array
        const contents = data.map((row) => ({
          title: row['content_title'] || row['Title'] || '',
          description: row['content_description'] || row['Description'] || '',
          image: null,
        }));

        reset({
          // slug: first['slug'] || '',
          title: first['title'] || '',
          description: first['description'] || '',
          contents,
        });
        toast.success('Form filled from file!');
      } catch (err) {
        console.error(err);
        toast.error('Failed to parse file');
      }
    };

    if (ext === 'csv') {
      reader.readAsText(file);
    } else if (ext === 'xlsx' || ext === 'xls') {
      reader.readAsBinaryString(file);
    } else {
      toast.error('Unsupported file type');
    }
  };

  return (
    <section className="p-3 space-y-3">
      <Card className="w-full rounded-md mb-2">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 w-full">
            <div>
              <Label htmlFor="faqFile" className="pb-1">Import Excel/CSV</Label>
              <Input
                id="faqFile"
                type="file"
                accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
                onChange={handleFileUpload}
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <DownloadCSVButton />
              <Button asChild>
                <Link href="/admin/firstPage/smartdashboard">See all Alumni</Link>
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Create Smart Dashboard</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* <Controller
              control={control}
              name="slug"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Slug" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup className='w-full'>
                      <SelectLabel>Slug</SelectLabel>
                      <SelectItem value="Java">Java</SelectItem>
                      <SelectItem value="Python">Python</SelectItem>
                      <SelectItem value="Mern">Mern</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              )}
            /> */}
            <div>
              <Label className='pb-2'>Title</Label>
              <Input {...register('title', { required: true })} placeholder="Dashboard Title" />
            </div>

            <div>
              <Label className='pb-2'>Description</Label>
              <Textarea {...register('description', { required: true })} placeholder="Dashboard Description" />
            </div>

            {/* Dynamic Contents */}
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Contents</h2>
              {fields.map((field, index) => (
                <Card key={field.id} className="p-4 space-y-3 border border-gray-200">
                  <div>
                    <h2 className="text-lg font-semibold mb-3">Content {index + 1}</h2>
                    <Label className="pb-2">Title</Label>
                    <Input
                      {...register(`contents.${index}.title` as const, { required: true })}
                      placeholder="Content Title"
                    />
                  </div>

                  <div>
                    <Label className="pb-2">Description</Label>
                    <Textarea
                      {...register(`contents.${index}.description` as const, { required: true })}
                      placeholder="Content Description"
                    />
                  </div>

                  <div>
                    <Label className="pb-2">Image</Label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0] || null;
                        const current = getValues('contents');
                        current[index].image = file;
                        setValue('contents', [...current]);
                      }}
                    />
                    {watchedContents[index]?.image && (
                      <Image
                        src={URL.createObjectURL(watchedContents[index].image)}
                        alt="Content Image"
                        width={100}
                        height={100}
                        className="mt-2 object-contain"
                      />
                    )}
                  </div>

                  <div className='flex justify-end'>
                    <Button
                      type="button"
                      variant="destructive"
                      className='w-fit'
                      onClick={() => remove(index)}
                    >
                      Remove Content
                    </Button>
                  </div>
                </Card>
              ))}

              <Button
                type="button"
                onClick={() => append({ title: '', description: '', image: null })}
              >
                + Add Content
              </Button>
            </div>

            <div className='flex justify-end'>
              <Button type="submit">
                {loading?'Creating Smart Dashboard...':'✅ Save Smart Dashboard'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </section>
  );
}
