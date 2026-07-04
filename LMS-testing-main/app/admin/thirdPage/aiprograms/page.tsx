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
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogFooter,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Edit, Trash } from 'lucide-react';
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"


type Subtitle = { subtitle: string };
type Card = { title: string; subtitles: Subtitle[] };
type FormValues = {
    title: string;
    buttontext: string;
    buttonlink: string;
    cards: Card[];
};

export default function featuresTable() {
    const [Aiprograms, setAiPrograms] = useState([])
    const [searchQuery, setSearchQuery] = useState<string>('')
    const [loading, setLoading] = useState(true)
    const [page, setPage] = useState(1)
    const [pageCount, setPageCount] = useState(1)
    const router = useRouter();
    const [titleData, setTitledata] = useState([])
    const [open, setOpen] = useState(false)
    const [editingItem, setEditingItem] = useState<any>(null)

    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

    const handleEditClick = (item: any) => {
        setEditingItem(item)
        setOpen(true)
    }

    const handleChange = (field: string, value: string) => {
        setEditingItem({ ...editingItem, [field]: value })
    }

    const loadData = async () => {
        setLoading(true)
        try {
            let response
            if (searchQuery) {
                response = await axios.post(`${api}/api/thirdpage/aiprograms/${searchQuery}`)
                setAiPrograms(response.data?.programs || [])
                setPageCount(1) // when searching, probably only 1 page
            } else {
                response = await axios.get(`${api}/api/thirdpage/aiprograms?page=${page}&limit=5`)
                setAiPrograms(response.data?.programs || [])
                setPageCount(response.data?.totalPages || 1)
            }
        } catch (error: any) {
            toast.error(error.response.data.message || "Failed to load Aiprograms ❌")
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

    const loadTitle = async () => {
        try {
            const response = await axios.get(`${api}/api/thirdpage/aiprogramstitle/`);
            setTitledata(response.data?.programs)
        } catch (error) {
        }
    }

    const handleUpdate = async () => {
        try {
            setLoading(true)
            await axios.patch(`${api}/api/thirdpage/aiprogramstitle/${editingItem._id}`, editingItem)
            toast.success("Updated successfully ✅")
            setOpen(false)
            loadTitle()
        } catch (err: any) {
            toast.error(err.response?.data?.message || "Update failed ❌")
        }
        setLoading(false)
    }

    const handleDelete = async (id:any) => {
        try {
            setLoading(true)
            await axios.delete(`${api}/api/thirdpage/aiprogramstitle/${id}`)
            toast.success("Updated successfully ✅")
            setOpen(false)
            loadTitle()
        } catch (err: any) {
            toast.error(err.response?.data?.message || "Delete failed ❌")
        }
        setLoading(false)
    }

    useEffect(() => {
        loadTitle();
    }, [])

    return (
        <section className='p-3 w-full'>
            <header >
                <Card className="w-full rounded-md mb-3">
                    <CardHeader className='font-bold text-xl flex items-center justify-between'>
                        <Button disabled={Aiprograms.length >= 3}>
                            <Link href='/admin/thirdPage/aiprograms/create'>Create AI Programs</Link>
                        </Button>
                        <Button disabled={titleData.length >=1}>
                            <Link href='/admin/thirdPage/aiprograms/create'>Create Title</Link>
                        </Button>
                    </CardHeader>
                </Card>
            </header>
            <header>
                <Card className="w-full rounded-md mb-3">
                    <CardHeader className="font-bold flex flex-col">
                        <Table>
                            {/* <TableCaption className="text-xs pb-1">AI Programs Title Data</TableCaption> */}
                            <TableHeader>
                                <TableRow className='border'>
                                    <TableHead className="text-xs pb-1">Title</TableHead>
                                    <TableHead className="text-xs pb-1">Button Text</TableHead>
                                    <TableHead className="text-xs pb-1">Button Link</TableHead>
                                    <TableHead className="text-xs pb-1 text-center">Action</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody className='border'>
                                {titleData.map((item: any, index: number) => (
                                    <TableRow key={index}>
                                        <TableCell className="text-xs pb-1">{item.title}</TableCell>
                                        <TableCell className="text-xs pb-1">{item.buttontext || "-"}</TableCell>
                                        <TableCell className="text-xs pb-1">{item.buttonlink || "-"}</TableCell>
                                        <TableCell className="text-xs pb-1">
                                            <div className="flex items-center justify-center gap-3">
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleEditClick(item)}
                                                >
                                                    <Edit className="h-4 w-4" />
                                                </Button>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => handleDelete(item?._id)}
                                                    className="text-red-500 hover:text-red-700"
                                                >
                                                    <Trash className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                        <Dialog open={open} onOpenChange={setOpen}>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>Edit Title Data</DialogTitle>
                                </DialogHeader>
                                <div className="space-y-3">
                                    <div>
                                        <Label className="text-xs pb-1">Title</Label>
                                        <Input
                                            value={editingItem?.title || ""}
                                            onChange={(e) => handleChange("title", e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <Label className="text-xs pb-1">Button Text</Label>
                                        <Input
                                            value={editingItem?.buttontext || ""}
                                            onChange={(e) => handleChange("buttontext", e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <Label className="text-xs pb-1">Button Link</Label>
                                        <Input
                                            value={editingItem?.buttonlink || ""}
                                            onChange={(e) => handleChange("buttonlink", e.target.value)}
                                        />
                                    </div>
                                </div>
                                <DialogFooter>
                                    <Button onClick={handleUpdate}>{loading ? 'Updating ...' : '✅Update'}</Button>
                                </DialogFooter>
                            </DialogContent>
                        </Dialog>

                    </CardHeader>
                </Card>
            </header>

            <DataTable
                columns={mydata({ refreshData: loadData })}
                data={Aiprograms}
                onSearch={handleSearch}
                isLoading={loading}
                pageCount={pageCount}
                currentPage={page}
                onPageChange={setPage} // remove the throw
            />
        </section>
    )
}


