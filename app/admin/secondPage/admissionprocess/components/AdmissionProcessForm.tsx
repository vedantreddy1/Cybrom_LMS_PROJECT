'use client';

import { useForm, useFieldArray, Controller } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import React from 'react';
import Image from 'next/image';
import axios from 'axios';

type AlumniFormData = {
    heading: string;
    title: string;
    companylogo: { file: File | null }[];
    alumni: {
        logo: File | null;
        title: string;
        description: string;
    }[];
    buttontext: string;
    buttonlink: string;
    bgimage: File | null;
    cards: {
        bgcolor: string;
        title: string;
        description: string;
    }[];
};

export default function AdmissionProcessForm({
    id,
    defaultValues,
}: {
    id?: string;
    defaultValues?: any;
}) {
    const {
        register,
        control,
        handleSubmit,
        reset,
        setValue,
        getValues,
        watch,
    } = useForm<AlumniFormData>({
        defaultValues: defaultValues || {
            heading: '',
            title: '',
            companylogo: [{ file: null }],
            alumni: [{ logo: null, title: '', description: '' }],
            buttontext: '',
            buttonlink: '',
            bgimage: null,
            cards: [{ bgcolor: '', title: '', description: '' }],
        },
    });

    const { fields: companyLogoFields, append: appendCompanyLogo, remove: removeCompanyLogo } =
        useFieldArray({ control, name: 'companylogo' });

    const { fields: alumniFields, append: appendAlumni, remove: removeAlumni } =
        useFieldArray({ control, name: 'alumni' });

    const { fields: cardFields, append: appendCard, remove: removeCard } =
        useFieldArray({ control, name: 'cards' });

    const router = useRouter();
    const [loading, setLoading] = React.useState(false);

    const onSubmit = async (data: AlumniFormData) => {
        const formData = new FormData();
        formData.append('heading', data.heading);
        formData.append('title', data.title);
        formData.append('buttontext', data.buttontext);
        formData.append('buttonlink', data.buttonlink);

        if (data.bgimage) formData.append('bgimage', data.bgimage);

        data.companylogo.forEach((entry, i) => {
            if (entry.file) formData.append(`companylogo[${i}]`, entry.file);
        });

        data.alumni.forEach((entry, i) => {
            if (entry.logo) formData.append(`alumni[${i}][logo]`, entry.logo);
            formData.append(`alumni[${i}][title]`, entry.title);
            formData.append(`alumni[${i}][description]`, entry.description);
        });

        data.cards.forEach((entry, i) => {
            formData.append(`cards[${i}][bgcolor]`, entry.bgcolor);
            formData.append(`cards[${i}][title]`, entry.title);
            formData.append(`cards[${i}][description]`, entry.description);
        });

        try {
            setLoading(true);
            if (id) {
                // UPDATE
                await fetch(`/api/secondPage/admissionprocess/${id}`, {
                    method: 'PATCH',
                    body: formData,
                });
                toast.success('Admission process updated!');
            } else {
                // CREATE
                await fetch(`/api/secondPage/admissionprocess`, {
                    method: 'POST',
                    body: formData,
                });
                toast.success('Admission process created!');
            }

            reset();
            router.push('/admin/secondPage/admissionprocess');
        } catch (err) {
            toast.error('Upload failed.');
            console.error(err);
        }
        setLoading(false);
    };
    const watchedValues = watch();

    return (
        <section className="p-4 space-y-5">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-bold text-3xl">Admission Process Form</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label className='pb-2' htmlFor="heading">Heading</Label>
                                <Input id="heading" {...register('heading')} placeholder="Heading" />
                            </div>
                            <div>
                                <Label className='pb-2' htmlFor="title">Title</Label>
                                <Input id="title" {...register('title')} placeholder="Title" />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <Label className='pb-2' htmlFor="buttontext">Button Text</Label>
                                <Input id="buttontext" {...register('buttontext')} placeholder="Button Text" />
                            </div>
                            <div>
                                <Label className='pb-2' htmlFor="buttonlink">Button Link</Label>
                                <Input id="buttonlink" {...register('buttonlink')} placeholder="/apply" />
                            </div>
                        </div>

                        {/* Company Logos */}
                        <h3 className="font-semibold text-2xl">Company Logos</h3>
                        <Card className="p-4 grid grid-cols-1 md:grid-cols-3 gap-2 mb-2">
                            {companyLogoFields.map((field, index) => {
                                const file = watch(`companylogo.${index}.file`);
                                const preview = defaultValues?.companylogo?.[index]?.preview;

                                return (
                                    <div key={field.id} className="flex flex-col gap-2 mb-2">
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
                                        {/* ✅ Show preview */}
                                        {(file || preview) && (
                                            <Image
                                                src={file ? URL.createObjectURL(file) : preview}
                                                alt="logo preview"
                                                width={80}
                                                height={80}
                                                className="rounded-md border"
                                            />
                                        )}
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            className="w-fit"
                                            onClick={() => removeCompanyLogo(index)}
                                        >
                                            Remove
                                        </Button>
                                    </div>
                                );
                            })}
                        </Card>

                        <Button type="button" className='w-fit' onClick={() => appendCompanyLogo({ file: null })}>
                            + Add Logo
                        </Button>

                        {/* Alumni */}
                        <h3 className="font-semibold text-2xl">Alumni Cards</h3>
                        {alumniFields.map((field, index) => {
                            const file = watch(`alumni.${index}.logo`);
                            const preview = defaultValues?.alumni?.[index]?.preview;

                            return (
                                <Card key={field.id} className="p-4 space-y-2 mb-3 grid grid-cols-1 md:grid-cols-3">
                                    <div>
                                        <Label className="pb-2">Logo</Label>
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
                                        {/* ✅ Show preview */}
                                        {(file || preview) && (
                                            <img
                                                src={file ? URL.createObjectURL(file) : preview}
                                                alt="logo preview"
                                                className="rounded-md border w-20 h-20 object-contain"
                                            />
                                        )}

                                    </div>
                                    <div>
                                        <Label className="pb-2">Title</Label>
                                        <Input {...register(`alumni.${index}.title`)} placeholder="Title" />
                                    </div>
                                    <div>
                                        <Label className="pb-2">Description</Label>
                                        <Textarea
                                            {...register(`alumni.${index}.description`)}
                                            placeholder="Description"
                                        />
                                    </div>
                                    <Button
                                        type="button"
                                        variant="destructive"
                                        className="w-fit"
                                        onClick={() => removeAlumni(index)}
                                    >
                                        Remove
                                    </Button>
                                </Card>
                            );
                        })}

                        <Button
                            type="button"
                            onClick={() => appendAlumni({ logo: null, title: '', description: '' })}
                        >
                            + Add Alumni
                        </Button>


                        {/* Cards */}
                        <Card className='p-4'>
                            <h3 className="font-semibold text-2xl pb-4">Cards</h3>
                            {cardFields.map((field, index) => (
                                <div key={field.id} className="grid grid-cols-3 gap-2 mb-0">
                                    <div>
                                        <Label className='pb-2'>Bg Color</Label>
                                        <Input type='color' {...register(`cards.${index}.bgcolor`)} placeholder="Background color" />
                                    </div>
                                    <div>
                                        <Label className='pb-2'>Title</Label>
                                        <Input {...register(`cards.${index}.title`)} placeholder="Card Title" />
                                    </div>
                                    <div>
                                        <Label className='pb-2'>Description</Label>
                                        <Input {...register(`cards.${index}.description`)} placeholder="Card Description" />
                                    </div>
                                    <Button type="button" variant="destructive" className='w-fit' onClick={() => removeCard(index)}>
                                        Remove card {index + 1}
                                    </Button>
                                </div>
                            ))}
                            <Button type="button" className='w-fit' onClick={() => appendCard({ bgcolor: '', title: '', description: '' })}>
                                + Add Card
                            </Button>
                        </Card>

                        {/* Background Image */}
                        <div>
                            <Label htmlFor="bgimage">Background Image</Label>
                            <Input
                                id="bgimage"
                                type="file"
                                accept="image/*"
                                onChange={(e) => setValue('bgimage', e.target.files?.[0] || null)}
                            />
                        </div>


                        <Button type="submit" className="w-fit" disabled={loading}>
                            {loading ? 'Submitting...' : '✅ Save Admission Process'}
                        </Button>
                    </CardContent>
                </Card>
            </form>

            {/* ✅ Live Preview */}
            <section className="p-4 border rounded-md bg-muted">
                <h2 className="text-lg font-bold mb-4">Live Preview</h2>
                <p><strong>Heading:</strong> {watchedValues.heading}</p>
                <p><strong>Title:</strong> {watchedValues.title}</p>
                <p><strong>Button:</strong> {watchedValues.buttontext} </p>
                <p><strong>ButtonLink:</strong> {watchedValues.buttonlink} </p>
                <div className='flex items-center gap-5'>
                    <Label className='text-md font-bold'>Bg Image : </Label>
                    {watchedValues.bgimage && <img src={URL.createObjectURL(watchedValues.bgimage)} alt="BG" className="w-40 mt-2" />}
                </div>
              
                <Label className="mt-4 text-2xl">Alumni Data</Label>
                {watchedValues.alumni?.map((alum, i) => (
                    <div key={i} className="mt-1 border p-2">
                        {alum.logo && <Image src={URL.createObjectURL(alum.logo)} height={40} width={60} alt="" />}
                        <p><strong>Title:</strong> {alum.title}</p>
                        <p><strong>Description:</strong> {alum.description}</p>
                    </div>
                ))}
            </section>
        </section>
    );
}
