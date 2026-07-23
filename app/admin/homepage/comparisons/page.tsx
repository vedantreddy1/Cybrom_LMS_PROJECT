'use client'

import { DataTable } from '@/components/ui/data-tables'
import React, { useEffect, useState } from 'react'
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash, ArrowUpDown } from "lucide-react";
import axios from "axios";
import { Card, CardHeader } from "@/components/ui/card"
import Link from "next/link"
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation'

type RoleData = {
  text: string
  image: string | null
  description: string
}

type Comparison = {
  _id: string
  cybrom: RoleData
  competitor: RoleData
}

export default function ComparisonTable() {
  const [comparisons, setComparisons] = useState<Comparison[]>([])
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
        response = await axios.post(`${api}/api/homepage/comparison/${searchQuery}`)
        setComparisons(response?.data?.data || [])
      } else {
        response = await axios.get(`${api}/api/homepage/comparison`)
        setComparisons(response.data?.data || [])
      }
    } catch (error: any) {
  
      toast.error(error.response?.data?.message || "Failed to load comparisons ❌")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    try {
      const res = await axios.delete(`${api}/api/homepage/comparison/${id}`);
      toast.success(res.data.message || "✅ Comparison deleted successfully")
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const columns: ColumnDef<Comparison>[] = [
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
      accessorKey: "cybrom",
      header: "Cybrom",
      cell: ({ row }) => {
        const cybrom = row.getValue("cybrom") as RoleData
        return (
          <div className="flex items-center gap-2">
            {cybrom.image && <img src={cybrom.image} alt="Cybrom" className="w-16 h-16 object-cover rounded" />}
            <div className="flex flex-col">
              <div><strong>Text:</strong> {cybrom.text}</div>
              <div><strong>Description:</strong> {cybrom.description}</div>
            </div>
          </div>
        )
      },
    },

    {
      accessorKey: "competitor",
      header: "Competitor",
      cell: ({ row }) => {
        const competitor = row.getValue("competitor") as RoleData
        return (
          <div className="flex items-center gap-2">
            {competitor.image && <img src={competitor.image} alt="Competitor" className="w-16 h-16 object-cover rounded" />}
            <div className="flex flex-col">
              <div><strong>Text:</strong> {competitor.text}</div>
              <div><strong>Description:</strong> {competitor.description}</div>
            </div>
          </div>
        )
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
              <DropdownMenuItem onClick={() => router.push(`/admin/homepage/comparisons/${item._id}/view`)}>
                <Eye className="mr-2 h-4 w-4" /> View
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push(`/admin/homepage/comparisons/${item._id}/edit`)}>
                <Edit className="mr-2 h-4 w-4" /> Update
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleDelete(item._id)}>
                <Trash className="mr-2 h-4 w-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )
      },
    },
  ]

  useEffect(() => {
    loadData()
  }, [page, searchQuery])

  return (
    <section className='p-3 w-full'>
      <header>
        <Card className="w-full rounded-md mb-3">
          <CardHeader className='font-bold text-xl flex items-center justify-between'>
            <Button>
              <Link href='/admin/homepage/comparisons/create'>Create Comparisons</Link>
            </Button>
          </CardHeader>
        </Card>
      </header>

      <DataTable
        columns={columns}
        data={comparisons}
        onSearch={setSearchQuery}
        isLoading={loading}
        pageCount={pageCount}
        currentPage={page}
        onPageChange={setPage}
      />
    </section>
  )
}
