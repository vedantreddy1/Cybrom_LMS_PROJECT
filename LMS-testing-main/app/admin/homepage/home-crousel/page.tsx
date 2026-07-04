'use client'

import { DataTable } from '@/components/ui/data-tables'
import React, { useEffect, useState } from 'react'
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash, ArrowUpDown, ArrowDownUp } from "lucide-react";
import axios from "axios";
import { Card, CardHeader } from "@/components/ui/card"
import Link from "next/link"
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation';
import Image from 'next/image';

type ImageObj = {
  _id?: string;
  url: string;
};

type CarouselType = {
  _id: string;
  images: ImageObj[];
  createdAt: string;
  updatedAt: string;
};

export default function FeaturesTable() {
  const [benefits, setBenefits] = useState<CarouselType[]>([])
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
        response = await axios.post(`${api}/api/homepage/home-crousel/${searchQuery}`)
        setBenefits(response.data?.data || [])
        setPageCount(1)
      } else {
        response = await axios.get(`${api}/api/homepage/home-crousel?page=${page}&limit=5`)
        setBenefits(response.data || [])
        setPageCount(response.data?.totalPages || 1)
      }
    } catch (error: any) {
   
      toast.error(error.response?.data?.message || "Failed to load home-crousel ❌")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const res = await axios.delete(`${api}/api/homepage/features/${id}`);
      toast(res.data.message || "✅ Deleted successfully")
      loadData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete");
    }
  };

  const columns: ColumnDef<CarouselType>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && "indeterminate")}
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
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
      accessorKey: "images",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Images
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => {
        const images = row.original.images
        return (
          <div className="flex gap-2 flex-wrap">
            {images?.map((item, index) => (
              <Image
                key={item._id || index}
                src={item.url}
                alt={`Carousel ${index}`}
                width={30}
                height={20}
                className="rounded-md border"
              />
            ))}
          </div>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const item = row.original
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
              <DropdownMenuItem onClick={() => router.push(`/admin/homepage/home-crousel/${item._id}/view`)}>
                <ArrowDownUp className="mr-2 h-4 w-4" /> Change Order
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push(`/admin/homepage/home-crousel/${item._id}/edit`)}>
                <Edit className="mr-2 h-4 w-4" /> Update
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleDelete(item._id)}>
                <Trash className="mr-2 h-4 w-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    }
  ];

  useEffect(() => {
    loadData()
  }, [page, searchQuery])

  return (
    <section className='p-3 w-full'>
      <header>
        <Card className="w-full rounded-md mb-3">
          <CardHeader className='font-bold text-xl flex items-center justify-between'>
            <Button disabled={benefits.length >= 1}>
              <Link href='/admin/homepage/home-crousel/create'>Create Home-Crousel</Link>
            </Button>
          </CardHeader>
        </Card>
      </header>

      <DataTable
        columns={columns}
        data={benefits}
        onSearch={setSearchQuery}
        isLoading={loading}
        pageCount={pageCount}
        currentPage={page}
        onPageChange={setPage}
      />
    </section>
  )
}
