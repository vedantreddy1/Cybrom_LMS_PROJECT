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

export default function smartDashboard() {
    const [recognised, setRecognised] = useState([])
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
                response = await axios.post(`${api}/api/firstpage/recognised/${searchQuery}`)
                setRecognised(response?.data?.data || [])
              
            } else {
                response = await axios.get(`${api}/api/firstpage/recognised?page=${page}&limit=5`)
            }
            setRecognised(response?.data?.data || [])
           
            setPageCount(response?.data?.totalPages || 1)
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

    if(loading) return (
    <section className='h-1/2 flex itemce justify-center'>
        <h2 className='text-gray-700'>loading ...</h2>
    </section>)

    return (
        <section className='p-3 w-full'>
            <header >
                <Card className="w-full rounded-md mb-3">
                    <CardHeader className=' flex items-center justify-between'>
                        <section>
                            <Button disabled={recognised.length >=1 }>
                                <Link href='/admin/firstPage/recognised/create'>Add Recognised Section</Link>
                            </Button>
                        </section>
                    </CardHeader>
                </Card>
            </header>

            <DataTable
                columns={mydata({ refreshData: loadData })}
                data={recognised}
                onSearch={handleSearch}
                isLoading={loading}
                pageCount={pageCount}
                currentPage={page}
                onPageChange={setPage} // remove the throw
            />
        </section>
    )
}


