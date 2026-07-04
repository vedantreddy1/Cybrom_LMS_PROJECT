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

const FaqTableData = () => {
    const [contact, setContact] = useState([])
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
                response = await axios.post(`${api}/api/secondPage/connectwithus/${searchQuery}`)
                setContact(response.data?.data || [])

                setPageCount(1) // when searching, probably only 1 page
            } else {
                response = await axios.get(`${api}/api/secondPage/connectwithus`)
                setContact(response.data.data || [])
      
                setPageCount(response.data?.totalPages || 1)
            }
        } catch (error: any) {
         
            toast.error(error.response.data.message || "Failed to load testimonials ❌")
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
                            <Button disabled={contact.length >= 1}>
                                <Link href='/admin/secondPage/connect-with-us/create'>Add Connect-With-Us</Link>
                            </Button>
                        </section>
                    </CardHeader>
                </Card>
            </header>

            <DataTable
                columns={mydata({ refreshData: loadData })}
                data={contact}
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
