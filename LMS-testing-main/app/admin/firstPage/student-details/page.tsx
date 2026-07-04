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

const Page = () => {
    const [stuinfo, setStuInfo] = useState([])
    const [searchQuery, setSearchQuery] = useState<string>('')
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [pageCount, setPageCount] = useState(1)

    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

    const loadData = async () => {
        setLoading(true)
        try {
            let response;

            if (searchQuery) {
                response = await axios.get(`${api}/api/studentplacementrecord/${searchQuery}`)
            } else {
                response = await axios.get(`${api}/api/studentplacementrecord?page=${page}&limit=5`)
            }
            setStuInfo(response?.data?.data || [])
            setPageCount(response?.data?.pagination?.totalPages || 1)

        } catch (error) {
        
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
            <header >
                <Card className="w-full rounded-md mb-3">
                    <CardHeader className=' flex items-center justify-between'>
                        <section>
                            <Button>
                                <Link href='/admin/firstPage/student-details/create'>Add Student Information</Link>
                            </Button>
                        </section>
                    </CardHeader>
                </Card>
            </header>

            <DataTable
                columns={mydata({ refreshData: loadData })}
                data={stuinfo}
                onSearch={handleSearch}
                isLoading={loading}
                pageCount={pageCount}
                currentPage={page}
                onPageChange={setPage} // remove the throw
            />
        </section>
    )
}

export default Page
