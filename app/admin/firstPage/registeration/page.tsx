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

type Contact = {
  _id: string
  title: string
  description: string
  buttontext: string
}


export default function RegisterPage() {
  const [register, setRegister] = useState([])
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(1)
  const router = useRouter();
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const loadData = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`${api}/api/firstpage/registerformui`)
      setRegister(response.data.data ||[])

    } catch (error: any) {
 
      toast.error(error.response.data.message || "Failed to load register ❌")
    } finally {
      setLoading(false)
    }
  }


  const handleDelete = async (id: any) => {
    try {
      const res = await axios.delete(`${api}/api/firstpage/registerformui/${id}`);
      toast(res.data.message || "✅Contact deleted successfull")
      loadData();
    } catch (err) {
      console.error(err);

    }
  };


  const column: ColumnDef<Contact>[] = [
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
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Description
            <ArrowUpDown />
          </Button>
        )
      },
      cell: ({ row }) => <div className="lowercase text-wrap">{row.getValue("description")}</div>
    },
    {
      accessorKey: "buttontext",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Buttontext
            <ArrowUpDown />
          </Button>
        )
      },
      cell: ({ row }) => <div className="lowercase">{row.getValue("buttontext")}</div>
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const register = row.original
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
                  router.push(`/admin/firstpage/registeration/${register._id}/view`)
                }
              >
                <Eye className="mr-2 h-4 w-4" /> View
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() =>
                  router.push(`/admin/firstpage/registeration/${register._id}/edit`)
                }
              >
                <Edit className="mr-2 h-4 w-4" /> Update
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleDelete(register._id)}>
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
  }, [])

  return (
    <section className='p-3 w-full'>
      <header >
        <Card className="w-full rounded-md mb-3">
          <CardHeader className='font-bold text-xl flex items-center justify-between'>
           <Button disabled={register.length>=1}>
            <Link href='/admin/firstpage/registeration/create'>Create registrationUI</Link>
           </Button>
          </CardHeader>
        </Card>
      </header>

      <DataTable
        columns={column}
        data={register}
        onSearch={handleSearch}
        isLoading={loading}
        pageCount={pageCount}
        currentPage={page}
        onPageChange={setPage} // remove the throw
      />
    </section>
  )
}
