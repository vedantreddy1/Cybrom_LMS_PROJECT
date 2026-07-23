'use client'

import React, { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import axios from 'axios'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Skeleton } from '@/components/ui/skeleton'

type Salary = {
    averageLPA: number
    description: string
    logo?: string
    bgcolor: string
}

type Role = {
    logo?: string
    bgcolor: string
    progressTitle: string
    progress: number
}

type Partner = {
    name: string
    logo?: string
}

type HiringCompany = {
    title1: string
    title2: string
    description: string
    placementpartnertitle: string
    title: string
    annualSalaries: Salary[]
    inDemandRoles: Role[]
    placementPartners: Partner[]
}

export default function HiringCompanyView() {
    const params = useParams()
    const id = params.id
    const [data, setData] = useState<HiringCompany | null>(null)
    const [loading, setLoading] = useState(false)
    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

    const loadData = async () => {
        setLoading(true)
        try {
            const response = await axios.get(`${api}/api/hiring-companies/${id}`)
            setData(response.data)
     
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadData()
    }, [])

    if (!data) return <p className="text-center mt-10">Loading...</p>

    return (
        <section className="p-3 max-w-full mx-auto">
            <header className="mb-4">
                <Card className="w-full rounded-md">
                    <CardHeader>
                        <section className="flex flex-col md:flex-row items-center justify-between gap-3">
                            {loading ? (
                                <div className="flex flex-col md:flex-row gap-3 w-full">
                                    <Skeleton className="h-10 w-full md:w-48 rounded" />
                                    <Skeleton className="h-10 w-full md:w-48 rounded" />
                                </div>
                            ) : (
                                <div className="flex flex-col md:flex-row gap-3 w-full">
                                    <Button className="w-full md:w-auto">
                                        <Link href="/admin/firstPage/hiring-companies/create">Add New Hiring Company</Link>
                                    </Button>
                                    <Button className="w-full md:w-auto">
                                        <Link href="/admin/firstPage/hiring-companies">See All Hiring Company</Link>
                                    </Button>
                                </div>
                            )}
                        </section>
                    </CardHeader>
                </Card>
            </header>
            <Card className="p-6">
                {/* Titles */}
                <CardHeader className="text-center">
                    <h1 className="text-3xl font-bold">{data.title1}</h1>
                    <p className="text-lg text-gray-600">{data.title2}</p>
                </CardHeader>

                <CardContent className="space-y-6">
                    {/* Annual Salaries */}
                    <div>
                        <h2 className="text-2xl font-semibold mb-3">Annual Salaries</h2>
                        {data.annualSalaries.map((salary, i) => (
                            <div key={i} className="flex items-center gap-4 mb-3 p-3 border rounded">
                                {salary.logo && (
                                    <img src={salary.logo} alt="Salary Logo" className="w-16 h-16 object-contain" />
                                )}
                                <div>
                                    <div className="text-xl font-bold" style={{ color: salary.bgcolor }}>
                                        {salary.averageLPA} LPA
                                    </div>
                                    <p className="text-gray-600">{salary.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* In-Demand Roles */}
                    <div>
                        <h2 className="text-2xl font-semibold mb-3">In-Demand Roles</h2>
                        <div className='mb-2'>
                            <h1 className='font-semibold text-2xl'>{data.title}</h1>
                            <h3 className='font-normal text-xl'>{data.description}</h3>
                        </div>
                        {data.inDemandRoles.map((role, i) => (
                            <div key={i} className="flex items-center gap-4 mb-3 p-3 border rounded">
                                {role.logo && (
                                    <img src={role.logo} alt={data.title} className="w-16 h-16 object-contain" />
                                )}
                                <div className="flex-1">

                                    <div className="mt-2">
                                        <div className="flex justify-between text-sm mb-1">
                                            <span>{role.progressTitle}</span>
                                            <span>{role.progress}%</span>
                                        </div>
                                        <Progress value={role.progress} className="h-2 rounded-full" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Placement Partners */}
                    <div>
                        <h2 className="text-2xl font-semibold mb-3">Placement Partners</h2>
                        <h2 className="text-2xl font-semibold mb-3"> {data.placementpartnertitle}</h2>
                        <div className="flex flex-wrap gap-4">
                            {data.placementPartners.map((partner, i) => (
                                <section key={i} className="flex items-center gap-3 p-3 border rounded flex-1 min-w-[180px]">

                                    {partner.logo && (
                                        <img src={partner.logo} alt={partner.name} className="w-16 h-16 object-contain" />
                                    )}
                                    <div className="font-medium">{partner.name}</div>
                                </section>
                            ))}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </section>
    )
}
