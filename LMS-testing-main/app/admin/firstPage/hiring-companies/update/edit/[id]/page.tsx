'use client'

import React, { useEffect, useState } from 'react'
import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup, SelectLabel } from "@/components/ui/select"
import axios from 'axios'
import { toast } from 'sonner'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

type SalaryInfo = {
    averageLPA: string
    description: string
    bgcolor: string
    logo?: File | string
}

type InDemandRole = {
    bgcolor: string
    progressTitle: string
    progress: number
    logo?: File | string
}

type PlacementPartner = {
    name: string
    logo?: File | string
}

type FormValues = {
    slug: string
    title1: string
    title2: string
    title: string
    highlightWord:string
    description: string
    placementpartnertitle: string
    annualSalaries: SalaryInfo[]
    inDemandRoles: InDemandRole[]
    placementPartners: PlacementPartner[]
}

export default function UpdateHiringCompany() {
    const params = useParams()
    const id = params.id
    const router = useRouter()
    const [loading, setLoading] = useState(true)
    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

    const { register, control, handleSubmit, reset, setValue } = useForm<FormValues>({
        defaultValues: {
            slug: '',
            title1: '',
            highlightWord:'',
            title2: '',
            title: '',
            description: '',
            placementpartnertitle: '',
            annualSalaries: [{ averageLPA: '', description: "", bgcolor: "#000000", logo: undefined }],
            inDemandRoles: [{ bgcolor: "#000000", progressTitle: "", progress: 0, logo: undefined }],
            placementPartners: [{ name: "", logo: undefined }],
        },
    })

    const { fields: salaryFields, append: addSalary, remove: removeSalary } = useFieldArray({ control, name: 'annualSalaries' })
    const { fields: roleFields, append: addRole, remove: removeRole } = useFieldArray({ control, name: 'inDemandRoles' })
    const { fields: partnerFields, append: addPartner, remove: removePartner } = useFieldArray({ control, name: 'placementPartners' })

    // ---------------- Disabled state ----------------
    const [disabledFields, setDisabledFields] = useState<{ [key: string]: boolean }>({})

    const isDisabled = (prefix: string, index: number, field: string) =>
        !!disabledFields[`${prefix}-${index}-${field}`]

    const toggleDisabled = (prefix: string, index: number, field: string) =>
        setDisabledFields(prev => ({
            ...prev,
            [`${prefix}-${index}-${field}`]: !prev[`${prefix}-${index}-${field}`]
        }))

    // ---------------- Load Existing Data ----------------

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await axios.get(`${api}/api/hiring-companies/${id}`)
                const data = res.data
     
                reset({
                    slug: data.slug || '',
                    title1: data.title1 || '',
                    highlightWord:data.highlightWord || '',
                    title2: data.title2 || '',
                    title: data.title || '',
                    description: data.description || '',
                    placementpartnertitle: data.placementpartnertitle || '',
                    annualSalaries: data.annualSalaries?.map((s: any) => ({
                        averageLPA: String(s.averageLPA),
                        description: s.description,
                        bgcolor: s.bgcolor || "#000000",
                        logo: s.logo
                    })) || [],
                    inDemandRoles: data.inDemandRoles?.map((r: any) => ({
                        bgcolor: r.bgcolor || "#000000",
                        progressTitle: r.progressTitle,
                        progress: r.progress,
                        logo: r.logo
                    })) || [],
                    placementPartners: data.placementPartners?.map((p: any) => ({
                        name: p.name,
                        logo: p.logo
                    })) || []
                })
            } catch (err) {
                console.error(err)
                toast.error("Failed to load company data ❌")
            } finally {
                setLoading(false)
            }
        }

        fetchData()
    }, [id, reset])



    // ---------------- Form Submit (Update) ----------------
    const onSubmit = async (data: FormValues) => {
        const formData = new FormData()

        // ---------------- Top-level fields ----------------
        if (!isDisabled('slug', 0, 'slug')) formData.append("slug", data.slug)
        if (!isDisabled('titles', 0, 'title1')) formData.append("title1", data.title1)
                    if (!isDisabled('titles', 0, 'highlightWord')) formData.append("highlightWord", data.highlightWord)

        if (!isDisabled('titles', 0, 'title2')) formData.append("title2", data.title2)
        if (!isDisabled('titles', 0, 'title')) formData.append("title", data.title) // ✅ FIX
        if (!isDisabled('titles', 0, 'description')) formData.append("description", data.description)
        if (!isDisabled('titles', 0, 'placementpartnertitle')) formData.append("placementpartnertitle", data.placementpartnertitle)

        // ---------------- Annual Salaries ----------------
        data.annualSalaries.forEach((item, i) => {
            if (!isDisabled('annualSalaries', i, 'averageLPA')) formData.append(`annualSalaries[${i}][averageLPA]`, String(item.averageLPA))
            if (!isDisabled('annualSalaries', i, 'description')) formData.append(`annualSalaries[${i}][description]`, item.description)
            if (!isDisabled('annualSalaries', i, 'bgcolor')) formData.append(`annualSalaries[${i}][bgcolor]`, item.bgcolor)
            if (!isDisabled('annualSalaries', i, 'logo') && item.logo instanceof File) formData.append(`annualSalaries[${i}][logo]`, item.logo)
        })

        // ---------------- In-Demand Roles ----------------
        data.inDemandRoles.forEach((item, i) => {
            if (!isDisabled('inDemandRoles', i, 'bgcolor')) formData.append(`inDemandRoles[${i}][bgcolor]`, item.bgcolor)
            if (!isDisabled('inDemandRoles', i, 'progressTitle')) formData.append(`inDemandRoles[${i}][progressTitle]`, item.progressTitle)
            if (!isDisabled('inDemandRoles', i, 'progress')) formData.append(`inDemandRoles[${i}][progress]`, String(item.progress))
            if (!isDisabled('inDemandRoles', i, 'logo') && item.logo instanceof File) formData.append(`inDemandRoles[${i}][logo]`, item.logo)
        })

        // ---------------- Placement Partners ----------------
        data.placementPartners.forEach((item, i) => {
            if (!isDisabled('placementPartners', i, 'name')) formData.append(`placementPartners[${i}][name]`, item.name)
            if (!isDisabled('placementPartners', i, 'logo') && item.logo instanceof File) formData.append(`placementPartners[${i}][logo]`, item.logo)
        })

        try {
            setLoading(true)
            const res = await axios.patch(`${api}/api/hiring-companies/${id}`, formData)

            if (res.data.success) {
                toast.success("Hiring Company updated ✅")
                router.back();
            } else toast.error("Failed ❌")
        } catch (err) {
            console.error(err)
            toast.error("Error updating form ❌")
        }
        setLoading(false)
    }


    if (loading) return <p className="text-center mt-10">Loading...</p>

    return (
        <section className="p-3">
            <header>
                <Card className="w-full rounded-md mb-3">
                    <CardHeader>
                        <section className='flex items-center justify-between'>
                            <Button>
                                <Link href='/admin/firstPage/hiring-companies/create'>Add New Hiring Company</Link>
                            </Button>
                            <Button>
                                <Link href='/admin/firstPage/hiring-companies'>See All Hiring Company</Link>
                            </Button>
                        </section>
                    </CardHeader>
                </Card>
            </header>

            <Card className="p-6 max-w-full mx-auto">
                <CardHeader>
                    <h2 className="text-2xl font-bold">Update Hiring Company</h2>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                        {/* Slug */}
                        <div >
                            <Label className="pb-2">Slug</Label>
                            <div className="flex items-center gap-2">
                                <Controller
                                    control={control}
                                    name="slug"
                                    render={({ field }) => (
                                        <Select value={field.value} onValueChange={field.onChange} disabled={isDisabled('slug', 0, 'slug')}>
                                            <SelectTrigger className="w-full">
                                                <SelectValue placeholder="Select a course" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectGroup>
                                                    <SelectLabel>Courses</SelectLabel>
                                                    <SelectItem value="java">Java</SelectItem>
                                                    <SelectItem value="python">Python</SelectItem>
                                                    <SelectItem value="mern">Mern</SelectItem>
                                                </SelectGroup>
                                            </SelectContent>
                                        </Select>
                                    )}
                                />
                                <input type="checkbox" checked={isDisabled('slug', 0, 'slug')} onChange={() => toggleDisabled('slug', 0, 'slug')} /> Disable
                            </div>
                        </div>

                        {/* Titles */}
                        <div>
                            <Label className="pb-2">Title 1</Label>
                            <div className="flex items-center gap-2">
                                <Input {...register('title1')} disabled={isDisabled('titles', 0, 'title1')} />
                                <input type="checkbox" checked={isDisabled('titles', 0, 'title1')} onChange={() => toggleDisabled('titles', 0, 'title1')} /> Disable
                            </div>
                        </div>
                        <div>
                            <Label className="pb-2">highlight-Word</Label>
                            <div className="flex items-center gap-2">
                                <Input {...register('highlightWord')} disabled={isDisabled('titles', 0, 'highlightWord')} />
                                <input type="checkbox" checked={isDisabled('titles', 0, 'highlightWord')} onChange={() => toggleDisabled('titles', 0, 'highlightWord')} /> Disable
                            </div>
                        </div>
                        <div>
                            <Label className="pb-2">Title 2</Label>
                            <div className="flex items-center gap-2">
                                <Input {...register('title2')} disabled={isDisabled('titles', 0, 'title2')} />
                                <input type="checkbox" checked={isDisabled('titles', 0, 'title2')} onChange={() => toggleDisabled('titles', 0, 'title2')} /> Disable
                            </div>
                        </div>
                        <div>
                            <Label className="pb-2">Title</Label>
                            <div className="flex items-center gap-2">
                                <Input {...register('title')} disabled={isDisabled('titles', 0, 'title')} />
                                <input type="checkbox" checked={isDisabled('titles', 0, 'title')} onChange={() => toggleDisabled('titles', 0, 'title')} /> Disable
                            </div>
                        </div>
                        <div>
                            <Label className="pb-2">Description</Label>
                            <div className="flex items-center gap-2">
                                <Input {...register('description')} disabled={isDisabled('titles', 0, 'description')} />
                                <input type="checkbox" checked={isDisabled('titles', 0, 'description')} onChange={() => toggleDisabled('titles', 0, 'description')} /> Disable
                            </div>
                        </div>

                        {/* Annual Salaries */}
                        <div>
                            <h3 className="font-semibold text-2xl pb-2">Annual Salaries</h3>
                            {salaryFields.map((field, i) => (
                                <div key={field.id} className="grid grid-cols-1 gap-3 border p-3 rounded mb-3 relative">
                                    {['averageLPA', 'description', 'bgcolor', 'logo'].map(f => (
                                        <div key={f} className="flex items-center gap-2">
                                            <Label>{f === 'averageLPA' ? 'Average LPA' : f.charAt(0).toUpperCase() + f.slice(1)}</Label>
                                            {f === 'logo' ? (
                                                <Input type="file" onChange={e => e.target.files && setValue(`annualSalaries.${i}.logo`, e.target.files[0])} disabled={isDisabled('annualSalaries', i, f)} />
                                            ) : f === 'bgcolor' ? (
                                                <Input type="color" {...register(`annualSalaries.${i}.bgcolor`)} disabled={isDisabled('annualSalaries', i, f)} />
                                            ) : f === 'averageLPA' ? (
                                                <Input {...register(`annualSalaries.${i}.averageLPA`)} disabled={isDisabled('annualSalaries', i, f)} />
                                            ) : f === 'description' ? (
                                                <Input {...register(`annualSalaries.${i}.description`)} disabled={isDisabled('annualSalaries', i, f)} />
                                            ) : null}
                                            <input type="checkbox" checked={isDisabled('annualSalaries', i, f)} onChange={() => toggleDisabled('annualSalaries', i, f)} /> Disable
                                        </div>
                                    ))}
                                    <Button type="button" variant="destructive" className='w-fit' onClick={() => removeSalary(i)}>Remove Section</Button>
                                </div>
                            ))}
                            <div className='flex justify-end'>
                                <Button type="button" onClick={() => addSalary({ averageLPA: '', description: '', bgcolor: '#000000', logo: undefined })}>+ Add Salary</Button>
                            </div>
                        </div>

                        {/* In-Demand Roles */}
                        <div>
                            <h3 className="font-semibold text-2xl pb-2">In-Demand Roles</h3>
                            {roleFields.map((field, i) => (
                                <div key={field.id} className="grid grid-cols-1 gap-3 border p-3 rounded mb-3">
                                    <>
                                        {/* <div className="flex items-center gap-2">
                                            <Label>Title</Label>
                                            <Input {...register(`inDemandRoles.${i}.title`)} disabled={isDisabled('inDemandRoles', i, 'title')} />
                                            <input type="checkbox" checked={isDisabled('inDemandRoles', i, 'title')} onChange={() => toggleDisabled('inDemandRoles', i, 'title')} /> Disable
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Label>Description</Label>
                                            <Input {...register(`inDemandRoles.${i}.description`)} disabled={isDisabled('inDemandRoles', i, 'description')} />
                                            <input type="checkbox" checked={isDisabled('inDemandRoles', i, 'description')} onChange={() => toggleDisabled('inDemandRoles', i, 'description')} /> Disable
                                        </div> */}
                                        <div className="flex items-center gap-2">
                                            <Label>Bgcolor</Label>
                                            <Input type="color" {...register(`inDemandRoles.${i}.bgcolor`)} disabled={isDisabled('inDemandRoles', i, 'bgcolor')} />
                                            <input type="checkbox" checked={isDisabled('inDemandRoles', i, 'bgcolor')} onChange={() => toggleDisabled('inDemandRoles', i, 'bgcolor')} /> Disable
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Label>ProgressTitle</Label>
                                            <Input {...register(`inDemandRoles.${i}.progressTitle`)} disabled={isDisabled('inDemandRoles', i, 'progressTitle')} />
                                            <input type="checkbox" checked={isDisabled('inDemandRoles', i, 'progressTitle')} onChange={() => toggleDisabled('inDemandRoles', i, 'progressTitle')} /> Disable
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Label>Progress</Label>
                                            <Input type="number" {...register(`inDemandRoles.${i}.progress`)} disabled={isDisabled('inDemandRoles', i, 'progress')} />
                                            <input type="checkbox" checked={isDisabled('inDemandRoles', i, 'progress')} onChange={() => toggleDisabled('inDemandRoles', i, 'progress')} /> Disable
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Label>Logo</Label>
                                            <Input type="file" onChange={e => e.target.files && setValue(`inDemandRoles.${i}.logo`, e.target.files[0])} disabled={isDisabled('inDemandRoles', i, 'logo')} />
                                            <input type="checkbox" checked={isDisabled('inDemandRoles', i, 'logo')} onChange={() => toggleDisabled('inDemandRoles', i, 'logo')} /> Disable
                                        </div>
                                    </>

                                    <Button type="button" variant="destructive" className='w-fit' onClick={() => removeRole(i)}>Remove Section</Button>

                                </div>
                            ))}
                            <div className='flex justify-end'>
                                <Button type="button" onClick={() => addRole({ bgcolor: '#000000', progressTitle: '', progress: 0, logo: undefined })}>+ Add Role</Button>
                            </div>
                        </div>

                        {/* Placement Partners */}
                        <div>
                            <h3 className="font-semibold text-2xl pb-2">Placement Partners</h3>
                            {partnerFields.map((field, i) => (
                                <div key={field.id} className="grid grid-cols-1 gap-3 border p-3 rounded mb-3">
                                    {['name', 'logo'].map(f => (
                                        <div key={f} className="flex items-center gap-2">
                                            <Label>{f.charAt(0).toUpperCase() + f.slice(1)}</Label>
                                            {f === 'logo' ? (
                                                <Input type="file" onChange={e => e.target.files && setValue(`placementPartners.${i}.logo`, e.target.files[0])} disabled={isDisabled('placementPartners', i, f)} />
                                            ) : (
                                                <Input {...register(`placementPartners.${i}.name`)} disabled={isDisabled('placementPartners', i, f)} />
                                            )}
                                            <input type="checkbox" checked={isDisabled('placementPartners', i, f)} onChange={() => toggleDisabled('placementPartners', i, f)} /> Disable
                                        </div>
                                    ))}
                                    <Button type="button" variant="destructive" className='w-fit' onClick={() => removePartner(i)}>Remove Section</Button>
                                </div>
                            ))}
                            <div className='flex justify-end'>
                                <Button type="button" onClick={() => addPartner({ name: '', logo: undefined })}>+ Add Partner</Button>
                            </div>
                        </div>

                        <Button type="submit" className="w-fit flex justify-start">
                            {loading ? 'Updating Hiring Company...' : 'Update Hiring Company'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </section>
    )
}
