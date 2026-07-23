'use client';

import React, { useEffect, useState } from 'react';
import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { useRouter, useParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import Image from 'next/image';
import axios from 'axios';
import Link from 'next/link';

type AlumniFormData = {
  slug: string;
  heading: string;
  companylogo: { file: File | null; name?: string; url?: string }[];
  alumni: {
    logo: File | null;
    title: string;
    description: string;
    url?: string;
  }[];
  buttontext: string;
  buttonlink: string;
  image: File | null;
  imageUrl?: string; // URL for existing image to preview
  bgimage: File | null;
  bgimageUrl?: string; // URL for existing bgimage preview
};

export default function UpdateAlumniPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;
  const [loading, setLoading] = useState(true);

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    getValues,
    watch,
  } = useForm<AlumniFormData>({
    defaultValues: {
      slug: '',
      heading: '',
      companylogo: [{ file: null }],
      alumni: [{ logo: null, title: '', description: '' }],
      buttontext: '',
      buttonlink: '',
      image: null,
      bgimage: null,
    },
  });

  const {
    fields: companyLogoFields,
    append: appendCompanyLogo,
    remove: removeCompanyLogo,
  } = useFieldArray({
    control,
    name: 'companylogo',
  });

  const {
    fields: alumniFields,
    append: appendAlumni,
    remove: removeAlumni,
  } = useFieldArray({
    control,
    name: 'alumni',
  });

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  useEffect(() => {
    if (!id) return;
    async function fetchAlumni() {
      try {
        const res = await axios.get(`${api}/api/alumni/${id}`);
        const data = res.data?.data;

        const formData: AlumniFormData = {
          slug: data.slug || '',
          heading: data.heading || '',
          buttontext: data.buttontext || '',
          buttonlink: data.buttonlink || '',
          image: null,
          imageUrl: data.image || '',
          bgimage: null,
          bgimageUrl: data.bgimage || '',
          companylogo: (data.companylogo || []).map((logo: string) => ({
            file: null,
            name: logo.split('/').pop(),
            url: logo,
          })),
          alumni: (data.alumni || []).map((alum: any) => ({
            logo: null,
            url: alum.logo,
            title: alum.title,
            description: alum.description,
          })),
        };

        reset(formData);
        setLoading(false);
      } catch (error) {
  
        setLoading(false);
      }
    }

    fetchAlumni();
  }, [id, reset]);

  const onSubmit = async (data: AlumniFormData) => {
    const formData = new FormData();
    formData.append('slug', data.slug);
    formData.append('heading', data.heading);
    formData.append('buttontext', data.buttontext);
    formData.append('buttonlink', data.buttonlink);

    if (data.image) formData.append('image', data.image);
    if (data.bgimage) formData.append('bgimage', data.bgimage);

    data.companylogo.forEach((entry, i) => {
      if (entry.file) {
        formData.append(`companylogo[${i}]`, entry.file);
      }
    });

    data.alumni.forEach((entry, i) => {
      if (entry.logo) formData.append(`alumni[${i}][logo]`, entry.logo);
      formData.append(`alumni[${i}][title]`, entry.title);
      formData.append(`alumni[${i}][description]`, entry.description);
    });

    try {
      const response = await axios.patch(`${api}/api/alumni/${id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const result = await response.data;
      if (!response.status) throw new Error(result.error || 'Update failed');

      toast.success('Alumni entry updated!');
      router.push('/admin/firstPage/alumni');
    } catch (err) {
      toast.error('Update failed.');
      console.error(err);
    }
  };

  const watchedValues = watch();

  if (loading) {
    return <section className="absolute inset-0 flex items-center justify-center">Loading alumni data...</section>;
  }

  return (
    <section className="p-3 space-y-5">
      <Card>
        <CardHeader>
          <Button type="button" className='w-fit'>
            <Link href='/admin/firstPage/alumni'>See All Alumni</Link>
          </Button>
        </CardHeader>
      </Card>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="font-bold text-3xl">Update Alumni Entry</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Controller
              control={control}
              name="slug"
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select Slug" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectLabel>Slug</SelectLabel>
                      <SelectItem value="Java">Java</SelectItem>
                      <SelectItem value="Python">Python</SelectItem>
                      <SelectItem value="Mern">Mern</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              )}
            />

            <Input {...register('heading')} placeholder="Heading" />
            <Input {...register('buttontext')} placeholder="Button Text" />
            <Input {...register('buttonlink')} placeholder="Button Link" />

            {/* Company Logos */}
            <div>
              <h3 className="font-semibold">Company Logos</h3>
              {companyLogoFields.map((field, index) => (
                <div key={field.id} className="flex items-center gap-2 mb-2">
                  <Controller
                    control={control}
                    name={`companylogo.${index}.file`}
                    render={({ field: { onChange } }) => (
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) => onChange(e.target.files?.[0] || null)}
                      />
                    )}
                  />
                  {field.url && (
                    <Image
                      src={field.url}
                      alt={`Company Logo ${index + 1}`}
                      width={60}
                      height={40}
                      className="object-contain"
                    />
                  )}
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => removeCompanyLogo(index)}
                  >
                    Remove
                  </Button>
                </div>
              ))}
              <Button type="button" onClick={() => appendCompanyLogo({ file: null })}>
                + Add Logo
              </Button>
            </div>

            {/* Alumni Entries */}
            <div className="mb-5">
              <h3 className="font-semibold text-2xl pb-2">Alumni Entries</h3>
              {alumniFields.map((field, index) => (
                <Card key={field.id} className="p-4 space-y-2 mb-3">
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0] || null;
                      const current = getValues('alumni');
                      current[index].logo = file;
                      setValue('alumni', [...current]);
                    }}
                  />
                  {field.url && (
                    <Image
                      src={field.url}
                      alt={`Alumni Logo ${index + 1}`}
                      width={60}
                      height={40}
                      className="object-contain mb-2"
                    />
                  )}
                  <Input {...register(`alumni.${index}.title`)} placeholder="Title" />
                  <Textarea {...register(`alumni.${index}.description`)} placeholder="Description" />
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => removeAlumni(index)}
                    className="w-fit"
                  >
                    Remove
                  </Button>
                </Card>
              ))}
              <Button
                disabled={alumniFields.length === 3}
                type="button"
                onClick={() => appendAlumni({ logo: null, title: '', description: '' })}
              >
                + Add Alumni
              </Button>
            </div>

            {/* Main Image */}
            <Label>Image</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => setValue('image', e.target.files?.[0] || null)}
            />
            {watchedValues.imageUrl && (
              <Image
                src={watchedValues.imageUrl}
                alt="Existing Main Image"
                width={120}
                height={80}
                className="mb-2 object-contain"
              />
            )}

            <Label>Background Image</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) => setValue('bgimage', e.target.files?.[0] || null)}
            />
            {watchedValues.bgimageUrl && (
              <Image
                src={watchedValues.bgimageUrl}
                alt="Existing Background Image"
                width={120}
                height={80}
                className="mb-2 object-contain"
              />
            )}

            {/* ✅ ONLY THIS BUTTON WILL SUBMIT */}
            <div className='flex justify-end'>
              <Button type="submit" className="w-fit mt-5">
              {loading ? 'Updating...' : '✅ Update Alumni Data'}
            </Button>
            </div>
          </CardContent>
        </Card>
      </form>
    </section>
  );
}
