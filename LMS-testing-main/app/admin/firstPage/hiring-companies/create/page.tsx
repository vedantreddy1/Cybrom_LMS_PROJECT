'use client'

import React, { useEffect, useState } from 'react'
import { useForm, useFieldArray, Controller } from 'react-hook-form'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import axios from 'axios'
import { toast } from 'sonner'
import * as XLSX from 'xlsx'
import Link from 'next/link'
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectLabel,
} from "@/components/ui/select"
import DownloadCSVButton from '../components/csvfilecreator/page'
import { Textarea } from '@/components/ui/textarea'
import { useRouter } from 'next/navigation'
import DynamicProgramSelector from '@/components/DynamicProgramSelector'
import { fetchPrograms } from '@/app/admin/programs/components/actions'

type SalaryInfo = {
  averageLPA: string
  description: string
  bgcolor: string
  logo?: File
}

type InDemandRole = {
  bgcolor: string
  progressTitle: string
  progress: number
  logo?: File
}

type PlacementPartner = {
  name: string
  logo?: File
}

type FormValues = {
  highlightWord?:string;
  slug: string
  subprogram?: string;
  type?: string;
  shortterm?: string;
  program: string
  title1: string
  title2: string
  title: string
  placementpartnertitle: string
  description: string
  annualSalaries: SalaryInfo[]
  inDemandRoles: InDemandRole[]
  placementPartners: PlacementPartner[]
}


// ---------------- Main Form ----------------
export default function CourseForm() {
  const { register, control, handleSubmit, reset, setValue } = useForm<FormValues>({
    defaultValues: {
      highlightWord:'',
      slug: '',
      title1: '',
      program: '',
      subprogram: '',
      type: '',
      shortterm: '',
      title2: '',
      title: '',
      description: "",
      placementpartnertitle: "",
      annualSalaries: [{ averageLPA: '', description: "", bgcolor: "", logo: undefined }],
      inDemandRoles: [{ bgcolor: "", progressTitle: "", progress: 0, logo: undefined }],
      placementPartners: [{ name: "", logo: undefined }],
    },
  })
  const [loading, setLoading] = React.useState(false)

  const { fields: salaryFields, append: addSalary, remove: removeSalary } = useFieldArray({ control, name: 'annualSalaries' })
  const { fields: roleFields, append: addRole, remove: removeRole } = useFieldArray({ control, name: 'inDemandRoles' })
  const { fields: partnerFields, append: addPartner, remove: removePartner } = useFieldArray({ control, name: 'placementPartners' })
  const [programs, setPrograms] = useState<any[]>([])
  const router = useRouter();
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"
  useEffect(() => {
    const loadPrograms = async () => {
      try {
        const data = await fetchPrograms()
        setPrograms(data)
      } catch (err) {
        console.error("Error fetching programs:", err)
        toast.error("Failed to load programs ❌")
      }
    }
    loadPrograms()
  }, [])
  const [lastSlug, setLastSlug] = useState<string>('');
  const onSubmit = async (data: FormValues) => {
     const highlight = data.highlightWord?.trim() || "";
  const title1 = data.title1?.trim() || "";

  // 🔍 Case-insensitive match
  const highlightFound =
    highlight !== "" && title1.toLowerCase().includes(highlight.toLowerCase());
    const formData = new FormData()
    const effectiveSlug =
      data?.type?.trim() ||
      data.subprogram?.trim() ||
      data.program?.trim() ||
      data.shortterm?.trim() ||
      lastSlug;

    setLastSlug(effectiveSlug);

    formData.append("slug", effectiveSlug)
    formData.append("highlightWord", data.highlightWord || "")

    formData.append("title1", data.title1)
    formData.append("title2", data.title2)
    formData.append("title", data.title)
    formData.append("description", data.description)
    formData.append("placementpartnertitle", data.placementpartnertitle)

    data.annualSalaries.forEach((item, i) => {
      formData.append(`annualSalaries[${i}][averageLPA]`, String(item.averageLPA))
      formData.append(`annualSalaries[${i}][description]`, item.description)
      formData.append(`annualSalaries[${i}][bgcolor]`, item.bgcolor)
      if (item.logo) formData.append(`annualSalaries[${i}][logo]`, item.logo)
    })

    data.inDemandRoles.forEach((item, i) => {
      formData.append(`inDemandRoles[${i}][bgcolor]`, item.bgcolor)
      formData.append(`inDemandRoles[${i}][progressTitle]`, item.progressTitle)
      formData.append(`inDemandRoles[${i}][progress]`, String(item.progress))
      if (item.logo) formData.append(`inDemandRoles[${i}][logo]`, item.logo)
    })

    data.placementPartners.forEach((item, i) => {
      formData.append(`placementPartners[${i}][name]`, item.name)
      if (item.logo) formData.append(`placementPartners[${i}][logo]`, item.logo)
    })

    try {
      setLoading(true)
   
      const res = await axios.post(`${api}/api/hiring-companies`, formData)
      toast.success(res.data.message || "Hiring Company created ✅")
      router.back();
    } catch (err) {
      console.error(err)
      toast.error("Error submitting form ❌")
    }
    setLoading(false);
  }

  // ---------------- CSV/Excel Import ----------------
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (evt) => {
      const data = evt.target!.result
      if (!data) return

      const workbook = XLSX.read(data, { type: 'binary' })
      const sheetName = workbook.SheetNames[0]
      const worksheet = workbook.Sheets[sheetName]
      const jsonData: any[] = XLSX.utils.sheet_to_json(worksheet, { defval: '' })

      // Map JSON into FormValues
      const annualSalaries: SalaryInfo[] = []
      const inDemandRoles: InDemandRole[] = []
      const placementPartners: PlacementPartner[] = []

      jsonData.forEach(row => {
        if (row.salary_averageLPA) {
          annualSalaries.push({
            averageLPA: (row.salary_averageLPA),
            description: row.salary_description || '',
            bgcolor: row.salary_bgcolor || '',
            logo: undefined
          })
        }
        if (row.role_progressTitle) {
          inDemandRoles.push({
            bgcolor: row.role_bgcolor || '',
            progressTitle: row.role_progressTitle || '',
            progress: Number(row.role_progress) || 0,
            logo: undefined,
          })
        }
        if (row.partner_name) {
          placementPartners.push({
            name: row.partner_name || '',
            logo: undefined
          })
        }
      })

      reset({
        slug: jsonData[0]?.slug || '',
        highlightWord:jsonData[0]?.highlightWord|| '',
        title1: jsonData[0]?.title1 || '',
        title2: jsonData[0]?.title2 || '',
        description: jsonData[0]?.description || '',
        title: jsonData[0]?.title || '',
        placementpartnertitle: jsonData[0]?.placementpartnertitle || '',
        annualSalaries,
        inDemandRoles,
        placementPartners
      })

      toast.success("Form populated from CSV ✅")
    }

    reader.readAsBinaryString(file)
  }

  return (
    <section className="p-3">
      <Card className="w-full rounded-md mb-3">
        <CardHeader className="flex flex-col md:flex-row md:justify-between gap-4">
          <div>
            <Label htmlFor="uploadFile" className='pb-2'>Import Excel/CSV</Label>
            <Input id="uploadFile" type="file" accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" onChange={handleFileUpload} />
          </div>
          <div className="flex gap-2">
            <DownloadCSVButton />
            <Button >
              <Link href="/admin/firstPage/hiring-companies">See all Hiring Companies</Link>
            </Button>
          </div>
        </CardHeader>
      </Card>

      <Card className="p-6 max-w-full mx-auto">
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">

            <div className="space-y-2">
              <Label>Select Program / Page</Label>
              <DynamicProgramSelector control={control} programs={programs} />
            </div>
            <div>
              <Label className='pb-1'>Title 1</Label>
              <Input {...register('title1')} />
            </div>
            <div>
              <Label className='pb-1'>highlightWord</Label>
              <Input {...register('highlightWord')} />
            </div>
            <div>
              <Label className='pb-1'>Title 2</Label>
              <Input {...register('title2')} />
            </div>
            <div>
              <Label className='pb-1'>In Demand Roles Title</Label>
              <Input {...register('title')} />
            </div>
            <div>
              <Label className='pb-1'>In Demand Roles Description</Label>
              <Textarea {...register('description')} />
            </div>

            <div>
              <Label className='pb-1'>Placement Partner Title</Label>
              <Input {...register('placementpartnertitle')} />
            </div>
            {/* Annual Salaries */}
            <div>
              <h2 className="font-semibold text-2xl mt-3">Annual Salaries</h2>
              {salaryFields.map((field, i) => (
                <div key={field.id} className="grid grid-cols-1 gap-3 border p-3 rounded mb-3 relative">
                  <Label className="" htmlFor={`annualSalaries.${i}.averageLPA`}>Heading </Label>
                  <Input type="text" placeholder="Heading" {...register(`annualSalaries.${i}.averageLPA`)} />
                  <Label className="" htmlFor={`annualSalaries.${i}.description`}>Description</Label>
                  <Input placeholder="Description" {...register(`annualSalaries.${i}.description`)} />
                  <Label className="" htmlFor={`annualSalaries.${i}.bgcolor`}>Background Color</Label>
                  <Input type="color" {...register(`annualSalaries.${i}.bgcolor`)} className='w-50' />
                  <Label className="" htmlFor={`annualSalaries.${i}.logo`}>Logo</Label>
                  <Input type="file" onChange={e => e.target.files && setValue(`annualSalaries.${i}.logo`, e.target.files[0])} />
                  <Button type="button" variant="destructive" className='w-fit' onClick={() => removeSalary(i)}>Remove Salary</Button>
                </div>
              ))}
              <div className='flex justify-end'>
                <Button type="button" onClick={() => addSalary({ averageLPA: '', description: '', bgcolor: '#000000', logo: undefined })}>
                  + Add Salary
                </Button>
              </div>
            </div>

            {/* In-Demand Roles */}
            <div>
              <h2 className="font-semibold text-2xl mt-3">In-Demand Roles</h2>
              {roleFields.map((field, i) => (
                <div key={field.id} className="grid grid-cols-1 gap-3 border p-3 rounded mb-3">
                  <Label className="" htmlFor={`inDemandRoles.${i}.bgcolor`}>Background Color</Label>
                  <Input type="color" {...register(`inDemandRoles.${i}.bgcolor`)} className='w-50' />
                  <Label className="" htmlFor={`inDemandRoles.${i}.progressTitle`}>Progress Title</Label>
                  <Input placeholder="Progress Title" {...register(`inDemandRoles.${i}.progressTitle`)} />
                  <Label className="" htmlFor={`inDemandRoles.${i}.progress`}>Progress %</Label>
                  <Input type="number" placeholder="Progress %" {...register(`inDemandRoles.${i}.progress`)} />
                  <Label className="" htmlFor={`inDemandRoles.${i}.logo`}>Logo</Label>
                  <Input type="file" onChange={e => e.target.files && setValue(`inDemandRoles.${i}.logo`, e.target.files[0])} />
                  <Button type="button" variant="destructive" className='w-fit' onClick={() => removeRole(i)}>Remove Role</Button>
                </div>
              ))}
              <div className='flex justify-end'>
                <Button type="button" onClick={() => addRole({ bgcolor: '#000000', progressTitle: '', progress: 0, logo: undefined })}>
                  + Add Role
                </Button>
              </div>
            </div>

            {/* Placement Partners */}
            <div>
              <h2 className="font-semibold text-2xl mt-3">Placement Partners</h2>
              {partnerFields.map((field, i) => (
                <div key={field.id} className="grid grid-cols-1 gap-3 border p-3 rounded mb-3">
                  <Label className="" htmlFor={`placementPartners.${i}.name`}>Name</Label>
                  <Input placeholder="Name" {...register(`placementPartners.${i}.name`)} />
                  <Label className="" htmlFor={`placementPartners.${i}.logo`}>Logo</Label>
                  <Input type="file" onChange={e => e.target.files && setValue(`placementPartners.${i}.logo`, e.target.files[0])} />
                  <Button type="button" variant="destructive" className='w-fit' onClick={() => removePartner(i)}>Remove Partner</Button>
                </div>
              ))}
              <div className='flex justify-end'>
                <Button type="button" onClick={() => addPartner({ name: '', logo: undefined })}>+ Add Partner</Button>
              </div>
            </div>

            <div className='flex justify-start'>
              <Button type="submit" className="w-fit">
                {loading ? "Creating..." : "Create Save ✅"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  )
}
