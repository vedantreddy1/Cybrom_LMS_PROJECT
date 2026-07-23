'use client';

import { useForm, useFieldArray, Controller } from 'react-hook-form';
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

import Papa from 'papaparse';
import * as XLSX from 'xlsx';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import DownloadCSVButton from '../components/csvfilecreator/page';
import Link from 'next/link';
import React from 'react';
import Image from 'next/image';

type AlumniFormData = {
  slug: string;
  heading: string;
  companylogo: { file: File | null; name?: string }[];
  alumni: {
    logo: File | null;
    title: string;
    description: string;
  }[];
  buttontext: string;
  buttonlink: string;
  image: File | null;
  bgimage: File | null;
};

export default function AlumniForm() {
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

  const router = useRouter();
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
  const [loading, setLoading] = React.useState(false);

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
      setLoading(true);
      const response = await fetch(`${api}/api/alumni`, {
        method: 'POST',
        body: formData,
      });

      const result = await response.json();
      if (!response.ok) throw new Error(result.error);

      toast.success('Alumni entry created!');
      reset();
      router.push('/admin/firstPage/alumni');
    } catch (err) {
    
      console.error(err);
    }
    setLoading(false)
  };

  // ✅ Handle CSV/Excel Upload and Fill Form
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const isCSV = file.type === 'text/csv';
    const isExcel = file.name.endsWith('.xlsx') || file.name.endsWith('.xls');

    const parseData = (raw: any[]) => {
      const first = raw[0];
      if (!first) return;

      const data: AlumniFormData = {
        slug: first.slug || '',
        heading: first.heading || '',
        buttontext: first.buttontext || '',
        buttonlink: first.buttonlink || '',
        image: null,
        bgimage: null,
        companylogo: (first.companylogo_files?.split(';') || []).map((name: string) => ({
          file: null,
          name,
        })),
        alumni: raw.map(row => ({
          logo: null,
          title: row.alumni_title || '',
          description: row.alumni_description || '',
        })),
      };

      reset(data);
      toast.success('Form populated from file!');
    };

    const reader = new FileReader();

    if (isCSV) {
      reader.onload = (event) => {
        const csv = event.target?.result as string;
        const result = Papa.parse(csv, { header: true });
        if (Array.isArray(result.data)) parseData(result.data);
      };
      reader.readAsText(file);
    } else if (isExcel) {
      reader.onload = (event) => {
        const data = new Uint8Array(event.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const jsonData = XLSX.utils.sheet_to_json(sheet);
        parseData(jsonData);
      };
      reader.readAsArrayBuffer(file);
    } else {
      toast.error('Unsupported file type. Upload CSV or Excel.');
    }
  };

  const watchedValues = watch();

  if (loading) {
    return <section className="absolute inset-0 flex items-center justify-center">Loading alumni data...</section>;
  }

  return (
    <section className='p-4 space-y-5'>
      {/* Header Actions */}
      <Card className="w-full rounded-md">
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
                <Link href="/admin/firstPage/alumni">See all Alumni</Link>
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className='font-bold text-3xl'>Alumni Form</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Form Fields */}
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
                  {/* {field.name && <span className="text-sm">{field.name}</span>} */}
                  <Button variant="destructive" onClick={() => removeCompanyLogo(index)}>Remove</Button>
                </div>
              ))}
              <Button onClick={() => appendCompanyLogo({ file: null })}>+ Add Logo</Button>
            </div>

            {/* Alumni Entries */}
            <div className='mb-5'>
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
                  <Input {...register(`alumni.${index}.title`)} placeholder="Title" />
                  <Textarea {...register(`alumni.${index}.description`)} placeholder="Description" />
                  <Button variant="destructive" disabled={index === 3} onClick={() => removeAlumni(index)} className='w-fit'>Remove</Button>
                </Card>
              ))}
              <Button onClick={() => appendAlumni({ logo: null, title: '', description: '' })}>+ Add Alumni</Button>
            </div>

            {/* Main Image */}
            <Label>Image</Label>
            <Input type="file" accept="image/*" onChange={(e) => setValue('image', e.target.files?.[0] || null)} />
            <Label>Background Image</Label>
            <Input type="file" accept="image/*" onChange={(e) => setValue('bgimage', e.target.files?.[0] || null)} />

            <Button type="submit" className="w-fit">
              {loading ? 'Submmiting ....' : '✅ Save Alumni Data'}
            </Button>
          </CardContent>
        </Card>
      </form>

      {/* ✅ Live Preview Section */}
      <section className="p-4 border rounded-md bg-muted">
        <h2 className="text-lg font-bold mb-4">Live Preview</h2>
        <p><strong>Slug:</strong> {watchedValues.slug}</p>
        <p><strong>Heading:</strong> {watchedValues.heading}</p>
        <p><strong>Button Text:</strong> {watchedValues.buttontext}</p>
        <p><strong>Button Link:</strong> {watchedValues.buttonlink}</p>

        {watchedValues.image && <img src={URL.createObjectURL(watchedValues.image)} alt="Image" className="w-40 mt-2" />}
        {watchedValues.bgimage && <img src={URL.createObjectURL(watchedValues.bgimage)} alt="BG" className="w-40 mt-2" />}

        <Label className='mt-2 text-2xl'>Company Logo</Label>
        {watchedValues.companylogo?.map((logo, i) => (
          logo?.file && <Image key={i} height={40} width={60} src={URL.createObjectURL(logo.file)} className="w-40 h-20 mt-2 object-containt" alt={''} />
        ))}

        {watchedValues.alumni?.map((alum, i) => (
          <div key={i} className="mt-4 border p-2">
            {alum.logo && <Image src={URL.createObjectURL(alum.logo)} height={40} width={60} className="w-20 h-20 mb-2" alt={''} />}
            <p><strong>Title:</strong> {alum.title}</p>
            <p><strong>Description:</strong> {alum.description}</p>
          </div>
        ))}
      </section>
    </section>
  );
}
