'use client'

import { DataTable } from '@/components/ui/data-tables'
import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { mydata } from './components/columns'
import axios from 'axios'
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Link from "next/link"
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { BookOpenCheck, Building2, CreditCard, Plus, Route, Sparkles } from 'lucide-react'

export type AdmissionProcess = {
    _id: string
    title?: string
    heading?: string
    companylogo?: string[]
    alumni?: { logo?: string; title?: string; description?: string }[]
    cards?: { bgcolor?: string; title?: string; description?: string }[]
    buttontext?: string
    buttonlink?: string
    bgimage?: string
}

function MetricCard({
    title,
    value,
    icon: Icon,
    tone,
}: {
    title: string
    value: number
    icon: React.ElementType
    tone: string
}) {
    return (
        <Card className={`rounded-xl border-0 py-0 shadow-sm ${tone}`}>
            <CardContent className="flex items-center justify-between p-3">
                <div>
                    <p className="text-xs font-medium opacity-80">{title}</p>
                    <p className="mt-1 text-2xl font-semibold leading-none">{value}</p>
                </div>
                <span className="rounded-full bg-white/65 p-2">
                    <Icon className="h-5 w-5" />
                </span>
            </CardContent>
        </Card>
    )
}

const AlumniData = () => {
    const [alumni, setAlumni] = useState<AdmissionProcess[]>([])
    const [searchQuery, setSearchQuery] = useState<string>('')
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [pageCount, setPageCount] = useState(1)
    const [total, setTotal] = useState(0)

    const loadData = useCallback(async () => {
        setLoading(true)
        try {
            const params = new URLSearchParams()
            params.set('page', String(page))
            params.set('limit', '8')
            if (searchQuery.trim()) {
                params.set('search', searchQuery.trim())
            }

            const response = await axios.get(`/api/secondPage/admissionprocess?${params.toString()}`)
            setAlumni(response?.data?.data || [])
            setPageCount(response?.data?.totalPages || 1)
            setTotal(response?.data?.total || 0)
        } catch (error) {
            console.error('Failed to load admission process data', error)
        } finally {
            setLoading(false)
        }
    }, [page, searchQuery])

    const handleSearch = (query: string) => {
        setSearchQuery(query)
        setPage(1)
    }

    const summary = useMemo(() => ({
        sections: total || alumni.length,
        steps: alumni.reduce((sum, item) => sum + (item.alumni?.length || 0), 0),
        cards: alumni.reduce((sum, item) => sum + (item.cards?.length || 0), 0),
        logos: alumni.reduce((sum, item) => sum + (item.companylogo?.length || 0), 0),
    }), [alumni, total])

    useEffect(() => {
        loadData()
    }, [loadData])

    return (
        <section className="w-full space-y-3 bg-gradient-to-br from-sky-50 via-white to-violet-50 p-2 md:p-3">
            <Card className="overflow-hidden rounded-2xl border-sky-100 bg-white/90 py-0 shadow-sm shadow-sky-100/70">
                <CardHeader className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                        <div className="flex flex-wrap items-center gap-2">
                            <Badge className="rounded-full border-sky-200 bg-sky-100 text-sky-700">
                                <Route className="h-3.5 w-3.5" />
                                Admission CMS
                            </Badge>
                            <Badge className="rounded-full border-violet-200 bg-violet-100 text-violet-700">
                                {summary.sections} section
                            </Badge>
                        </div>
                        <CardTitle className="mt-2 bg-gradient-to-r from-sky-700 via-indigo-700 to-violet-700 bg-clip-text text-2xl font-semibold tracking-tight text-transparent">
                            Admission Process
                        </CardTitle>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Manage hero copy, process steps, brand logos, CTA, and admission cards.
                        </p>
                    </div>

                    <Button
                        asChild
                        disabled={alumni.length >= 1}
                        className="bg-gradient-to-r from-sky-600 to-indigo-600 text-white shadow-sm shadow-sky-200 hover:from-sky-700 hover:to-indigo-700 disabled:pointer-events-none disabled:opacity-60"
                    >
                        <Link href="/admin/secondPage/admissionprocess/create">
                            <Plus className="h-4 w-4" />
                            Add Admission Process
                        </Link>
                    </Button>
                </CardHeader>
            </Card>

            <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard title="Sections" value={summary.sections} icon={Route} tone="bg-sky-100 text-sky-800" />
                <MetricCard title="Steps" value={summary.steps} icon={BookOpenCheck} tone="bg-emerald-100 text-emerald-800" />
                <MetricCard title="Cards" value={summary.cards} icon={CreditCard} tone="bg-violet-100 text-violet-800" />
                <MetricCard title="Logos" value={summary.logos} icon={Building2} tone="bg-amber-100 text-amber-800" />
            </div>

            <Card className="rounded-2xl border-indigo-100 bg-white/90 p-3 shadow-sm shadow-indigo-100/70">
                <div className="mb-2 flex items-center gap-2">
                    <Sparkles className="h-4 w-4 text-indigo-600" />
                    <h3 className="text-sm font-semibold text-indigo-950">Admission Content Records</h3>
                </div>
            <DataTable
                columns={mydata({ refreshData: loadData })}
                data={alumni}
                onSearch={handleSearch}
                isLoading={loading}
                pageCount={pageCount}
                currentPage={page}
                onPageChange={setPage}
                appearance="admin"
                density="compact"
                searchPlaceholder="Search title, heading, button..."
                customRenderColumnIds={["select", "title", "content", "bgimage", "actions"]}
            />
            </Card>
        </section>
    )
}

export default AlumniData
