'use client'

import { DataTable } from '@/components/ui/data-tables'
import React, { useEffect, useState } from 'react'
import { mydata } from './components/columns'
import axios from 'axios'
import {
    Card,
    CardHeader,
} from "@/components/ui/card"
import Link from "next/link"
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { Skeleton } from '@/components/ui/skeleton'

const FaqTableData = () => {
    const [data, setData] = useState([])
    const [searchQuery, setSearchQuery] = useState<string>('')
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [pageCount, setPageCount] = useState(1)

    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

    const loadData = async () => {
        setLoading(true)
        try {
            let response
            if (searchQuery) {
                response = await axios.post(`${api}/api/hiring-companies/${searchQuery}`)
                setData(response.data || [])
               
                setPageCount(1) 
            } else {
                response = await axios.get(`${api}/api/hiring-companies?page=${page}&limit=5`)
                setData(response.data.data || [])
          
                setPageCount(response.data?.totalPages || 1)
            }
        } catch (error: any) {
        
            toast.error(error.response.data.message || "Failed to load datas ❌")
        } finally {
            setLoading(false)
        }
    }


    const handleSearch = (query: string) => {
        setSearchQuery(query)
    }

    useEffect(() => {
        loadData()
    }, [page, searchQuery])

    return (
        <section className='p-3 w-full'>
            <header className="mb-4">
                <Card className="w-full rounded-md">
                    <CardHeader>
                        <section className="flex flex-col md:flex-row items-center justify-between gap-3 w-full">
                            {loading ? (
                                <Skeleton className="h-10 w-full md:w-48 rounded" />
                            ) : (
                                <Button className="w-full md:w-auto">
                                    <Link href="/admin/firstPage/hiring-companies/create">Add New Hiring Company</Link>
                                </Button>
                            )}
                        </section>
                    </CardHeader>
                </Card>
            </header>

            <DataTable
                columns={mydata({ refreshData: loadData })}
                data={data}
                onSearch={handleSearch}
                isLoading={loading}
                pageCount={pageCount}
                currentPage={page}
                onPageChange={setPage} // remove the throw
            />
        </section>
    )
}

export default FaqTableData
