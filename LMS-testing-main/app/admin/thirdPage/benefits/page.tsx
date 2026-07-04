'use client'

import { DataTable } from '@/components/ui/data-tables'
import React, { useEffect, useState } from 'react'
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash } from "lucide-react";
import axios from "axios";
import {
    Card,
    CardHeader,
} from "@/components/ui/card"
import Link from "next/link"
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { ArrowUpDown } from 'lucide-react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

type CardType = {
    title: string;
    description: string;
    image: string | null;
    bgimage: string | null;
};

type BenefitFormValues = {
    _id: string;
    title: string;
    description: string;
    cards: CardType[];
};

export default function benefitTable() {
    const [benefits, setBenefits] = useState([])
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
                response = await axios.post(`${api}/api/thirdpage/benefits/${searchQuery}`)
                setBenefits(response.data?.data || [])
                setPageCount(1) // when searching, probably only 1 page
            } else {
                response = await axios.get(`${api}/api/thirdpage/benefits?page=${page}&limit=5`)
                setBenefits(response.data.data || [])
                setPageCount(response.data?.totalPages || 1)
            }
        } catch (error: any) {
            toast.error(error.response.data.message || "Failed to load benefits ❌")
        } finally {
            setLoading(false)
        }
    }


    const handleDelete = async (id: any) => {
        try {
            const res = await axios.delete(`${api}/api/thirdpage/benefits/${id}`);
            toast(res.data.message || "✅Contact deleted successfull")
            loadData();
        } catch (err) {
            console.error(err);

        }
    };


    const column: ColumnDef<BenefitFormValues>[] = [
        {
            id: "select",
            header: ({ table }) => (
                <Checkbox
                    checked={
                        table.getIsAllPageRowsSelected() ||
                        (table.getIsSomePageRowsSelected() && "indeterminate")
                    }
                    onCheckedChange={(value) =>
                        table.toggleAllPageRowsSelected(!!value)
                    }
                    aria-label="Select all rows"
                />
            ),
            cell: ({ row }) => (
                <Checkbox
                    checked={row.getIsSelected()}
                    onCheckedChange={(value) => row.toggleSelected(!!value)}
                    aria-label="Select row"
                />
            ),
        },
        {
            accessorKey: "title",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                    >
                        Title
                        <ArrowUpDown />
                    </Button>
                )
            },
            cell: ({ row }) => <div className="uppercase">{row.getValue("title")}</div>
        },
        {
            accessorKey: "description",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() =>
                            column.toggleSorting(column.getIsSorted() === "asc")
                        }
                    >
                        Description
                        <ArrowUpDown />
                    </Button>
                );
            },
            cell: ({ row }) => {
                const desc: string = row.getValue("description") || "";
                const words = desc.split(" ");
                const preview =
                    words.length > 4 ? words.slice(0, 4).join(" ") + " ..." : desc;

                return <div className="lowercase">{preview}</div>;
            },
        },
        {
            accessorKey: "cards",
            header: ({ column }) => {
                return (
                    <Button
                        variant="ghost"
                        onClick={() =>
                            column.toggleSorting(column.getIsSorted() === "asc")
                        }
                    >
                        Cards Title
                        <ArrowUpDown />
                    </Button>
                );
            },
            cell: ({ row }) => {
                const cards = row.original.cards || [];
                return (
                    <section className="flex gap-2 flex-wrap">
                        {cards.slice(0, 2).map((item, index) => (
                            <div key={index} className="">
                                {item.title}
                            </div>
                        ))}
                        {cards.length > 2 && (
                            <span className="text-gray-500">+{cards.length - 2} more</span>
                        )}
                    </section>
                );
            },
        },
        {
            id: "actions",
            header: "Actions",
            cell: ({ row }) => {
                const benefits = row.original
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>

                            <DropdownMenuItem
                                onClick={() =>
                                    router.push(`/admin/thirdPage/benefits/${benefits._id}/view`)
                                }
                            >
                                <Eye className="mr-2 h-4 w-4" /> View
                            </DropdownMenuItem>
                            <DropdownMenuItem
                                onClick={() =>
                                    router.push(`/admin/thirdPage/benefits/${benefits._id}/edit`)
                                }
                            >
                                <Edit className="mr-2 h-4 w-4" /> Update
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDelete(benefits._id)}>
                                <Trash className="mr-2 h-4 w-4" /> Delete
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                )
            },
        }
    ];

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
                    <CardHeader className='font-bold text-xl flex items-center justify-between'>
                        <Button disabled={benefits.length >= 1}>
                            <Link href='/admin/thirdPage/benefits/create'>Create Benefits</Link>
                        </Button>
                    </CardHeader>
                </Card>
            </header>

            <DataTable
                columns={column}
                data={benefits}
                onSearch={handleSearch}
                isLoading={loading}
                pageCount={pageCount}
                currentPage={page}
                onPageChange={setPage} // remove the throw
            />
        </section>
    )
}


