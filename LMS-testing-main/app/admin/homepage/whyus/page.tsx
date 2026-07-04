'use client'

import { DataTable } from '@/components/ui/data-tables'
import React, { useEffect, useState } from 'react'
import axios from "axios";
import {
    Card,
    CardHeader,
} from "@/components/ui/card"
import Link from "next/link"
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation';
import { mydata } from './components/columns';

type CardType = {
    title: string;
    description: string;
    image: string | null;
    bgimage: string | null;
};

type FeaturesValue = {
    _id: string;
    title: string;
    description: string;
    cards: CardType[];
};

export default function featuresTable() {
    const [whyus, setWhyus] = useState([])
    const [searchQuery, setSearchQuery] = useState<string>('')
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [pageCount, setPageCount] = useState(1)
    const router = useRouter();
    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

    const loadData = async () => {
        setLoading(true)
        try {
            let response
            if (searchQuery) {
                response = await axios.post(`${api}/api/homepage/whyus/${searchQuery}`)
                setWhyus(response.data?.data || [])
      
                setPageCount(1) // when searching, probably only 1 page
            } else {
                response = await axios.get(`${api}/api/homepage/whyus?page=${page}&limit=5`)
                setWhyus(response.data?.data || [])
        
                setPageCount(response.data?.totalPages || 1)
            }
        } catch (error: any) {
      
            toast.error(error.response.data.message || "Failed to load whyus ❌")
        } finally {
            setLoading(false)
        }
    }


    useEffect(() => {
        loadData()
    }, [page, searchQuery])

    const handleSearch = (query: string) => {
        setSearchQuery(query)
    }

    return (
        <section className='p-3 w-full'>
            <header >
                <Card className="w-full rounded-md mb-3">
                    <CardHeader className='font-bold text-xl flex items-center justify-between'>
                        <Button disabled={whyus.length >= 1}>
                            <Link href='/admin/homepage/whyus/create'>Create Whyus</Link>
                        </Button>
                    </CardHeader>
                </Card>
            </header>

            <DataTable
                columns={mydata({ refreshData: loadData })}
                data={whyus}
                onSearch={handleSearch}
                isLoading={loading}
                pageCount={pageCount}
                currentPage={page}
                onPageChange={setPage} // remove the throw
            />
        </section>
    )
}


