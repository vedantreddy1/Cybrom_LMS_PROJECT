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
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter,
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input'
import { Edit, Trash } from 'lucide-react'

const FaqTableData = () => {
    const [testimonialData, setTestimonialData] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState<string>("")
    const [page, setPage] = useState(1)
    const [pageCount, setPageCount] = useState(1)

    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

    const [testimonial, setTestimonial] = useState<any>([])
    const [open, setOpen] = useState(false)
    const [editTitle, setEditTitle] = useState("")

    const loadData = async () => {
        setLoading(true)
        try {
            let response
            if (searchQuery) {
                response = await axios.post(`${api}/api/testimonialitem/${searchQuery}`)
                setTestimonialData(response.data?.data || [])
                setPageCount(1)
            } else {
                response = await axios.get(`${api}/api/testimonialitem?page=${page}&limit=5`)
                setTestimonialData(response.data?.data || [])
                setPageCount(response.data?.totalPages || 1)
            }
        } catch (error: any) {
            console.error("Error loading data:", error)
            toast.error(error.response?.data?.message || "Failed to load testimonials ❌")
            setTestimonialData([])
        } finally {
            setLoading(false)
        }
    }

    const loadTestimonial = async () => {
        try {
            const response = await axios.get(`${api}/api/testimonial`)
            setTestimonial(response.data.data || [])
            setEditTitle(response.data.data?.[0]?.title || "")
        } catch (error: any) {
            console.error("Error loading data:", error)
            toast.error(error.response?.data?.message || "Failed to load testimonial ❌")
            setTestimonial([])
        }
    }

    const handleUpdateTitle = async () => {
        try {
            setLoading(true)
            await axios.patch(`${api}/api/testimonial/${testimonial[0]?._id}`, {
                title: editTitle,
            })
            toast.success("Title updated ✅")
            loadTestimonial()
            setOpen(false)
        } catch (error: any) {
            console.error(error)
            toast.error("Failed to update title ❌")
        }
        setLoading(false);
    }

    const handleSearch = (query: string) => {
        setSearchQuery(query)
    }

    useEffect(() => {
        loadData()
        loadTestimonial()
    }, [page, searchQuery])

    const deleteTitle = async () => {
        try {
            const response = await axios.delete(`${api}/api/testimonial/${testimonial[0]?._id}`)
            toast.success(response.data.message || "data deleted successfull")
            loadData();
            loadTestimonial();
        } catch (error: any) {
            console.error("Error loading data:", error)
            toast.error(error.response?.data?.message || "Failed to load testimonial ❌")
            setTestimonial([])
        }
    }

    return (
        <>
            <section className='p-3 w-full'>

                {testimonial.length == 1 ? (
                    <Card className='grid grid-cols-1 md:grid-cols-2 p-5 mt-5 mb-5 rounded-md'>
                        <h1>Title : {testimonial[0]?.title}</h1>
                        <div className='flex items-center justify-center gap-2'>

                            {/* ✅ Edit Title Dialog */}
                            <Dialog open={open} onOpenChange={setOpen}>
                                <DialogTrigger asChild>
                                    <Button size='sm'><Edit /> Edit Title</Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Edit Testimonial Title</DialogTitle>
                                    </DialogHeader>
                                    <div className='space-y-3 mt-4'>
                                        <Input
                                            value={editTitle}
                                            onChange={(e) => setEditTitle(e.target.value)}
                                        />
                                    </div>
                                    <DialogFooter className='mt-4'>
                                        <Button variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                                        <Button onClick={handleUpdateTitle}>{loading ? 'Saving' : 'Save'}</Button>
                                    </DialogFooter>
                                </DialogContent>
                            </Dialog>

                            <Button size='sm' variant="destructive" onClick={deleteTitle}><Trash /> Delete Title</Button>
                        </div>
                    </Card>
                ) : ("")}

                <header >
                    <Card className="w-full rounded-md mb-3">
                        <CardHeader className=' flex items-center justify-between'>
                            <section>
                                <Button>
                                    <Link href='/admin/firstPage/testimonial/create'>Add New Testimonial</Link>
                                </Button>
                            </section>
                        </CardHeader>
                    </Card>
                </header>

                <DataTable
                    columns={mydata({ refreshData: loadData })}
                    data={testimonialData}
                    onSearch={handleSearch}
                    isLoading={loading}
                    pageCount={pageCount}
                    currentPage={page}
                    onPageChange={setPage}
                />


            </section>
        </>
    )
}

export default FaqTableData
