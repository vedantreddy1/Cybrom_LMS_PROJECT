'use client'

import { DataTable } from '@/components/ui/data-tables'
import React, { useEffect, useState } from 'react'
import axios from "axios";
import {
  Card,
  CardHeader,
} from "@/components/ui/card"
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import { useRouter } from 'next/navigation';
import { mydata } from './components/columns';
import {
  Table,
  TableBody,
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
} from "@/components/ui/dialog"
import { Edit, Trash, Plus } from 'lucide-react';
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from 'next/link';

export default function FeaturesTable() {
  const [courseBenefits, setCourseBenefits] = useState<any[]>([])
  const [titleData, setTitledata] = useState<any[]>([])
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [pageCount, setPageCount] = useState(1)
  const [open, setOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<any>(null)

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const loadData = async () => {
    setLoading(true)
    try {
      const response = await axios.get(`${api}/api/thirdpage/coursebenefits`)
      setCourseBenefits(response.data?.data || [])
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Failed to load courseBenefits ❌")
    } finally {
      setLoading(false)
    }
  }

  const loadTitle = async () => {
    try {
      const response = await axios.get(`${api}/api/thirdpage/coursebenefitstitle/`);
      setTitledata(response.data?.data || [])
    } catch (error) {
    }
  }

  useEffect(() => {
    loadData()
    loadTitle()
  }, [])

  const handleChange = (field: string, value: string) => {
    setEditingItem({ ...editingItem, [field]: value })
  }

  const handleCreateClick = () => {
    setEditingItem({ title: "", subtitle: "" }) // empty form
    setOpen(true)
  }

  const handleEditClick = (item: any) => {
    setEditingItem(item) // prefill with existing item
    setOpen(true)
  }

  const handleSave = async () => {
    try {
      setLoading(true)
      if (editingItem._id) {
        // Update
        await axios.patch(`${api}/api/thirdpage/coursebenefitstitle/${editingItem._id}`, editingItem)
        toast.success("Updated successfully ✅")
      } else {
        // Create
        await axios.post(`${api}/api/thirdpage/coursebenefitstitle`, editingItem)
        toast.success("Created successfully ✅")
      }
      setOpen(false)
      loadTitle()
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Save failed ❌")
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id: any) => {
    try {
      setLoading(true)
      await axios.delete(`${api}/api/thirdpage/coursebenefitstitle/${id}`)
      toast.success("Deleted successfully ✅")
      loadTitle()
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Delete failed ❌")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className='p-3 w-full'>
      <header>
        <Card className="w-full rounded-md mb-3">
          <CardHeader className='font-bold text-xl flex items-center justify-between'>
            <Button disabled={courseBenefits.length==4}>
              <Link href='/admin/thirdPage/coursebenefits/create' className='flex items-center justify-center gap-3'><Plus className="h-4 w-4" /> Create Cards</Link>
            </Button>
            <Button onClick={handleCreateClick} disabled={titleData.length >=1}>
              <Plus className="h-4 w-4 mr-2" /> Create Title
            </Button>
          </CardHeader>
        </Card>
      </header>

      <header>
        <Card className="w-full rounded-md mb-3">
          <CardHeader className="font-bold flex flex-col">
            <Table>
              <TableHeader>
                <TableRow className='border'>
                  <TableHead className="text-xs pb-1">Title</TableHead>
                  <TableHead className="text-xs pb-1">Sub Title</TableHead>
                  <TableHead className="text-xs pb-1 text-center">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody className='border'>
                {titleData.map((item: any, index: number) => (
                  <TableRow key={index}>
                    <TableCell className="text-xs pb-1">{item.title}</TableCell>
                    <TableCell className="text-xs pb-1">{item.subtitle || "-"}</TableCell>
                    <TableCell className="text-xs pb-1">
                      <div className="flex items-center justify-center">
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
          </CardHeader>
        </Card>
      </header>

      {/* ✅ Create / Update Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {editingItem?._id ? "Update Title" : "Create Title"}
            </DialogTitle>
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
              <Label className="text-xs pb-1">Sub Title</Label>
              <Input
                value={editingItem?.subtitle || ""}
                onChange={(e) => handleChange("subtitle", e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleSave} disabled={loading}>
              {loading
                ? editingItem?._id
                  ? "Updating..."
                  : "Creating..."
                : editingItem?._id
                ? "✅ Update"
                : "✅ Create"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <DataTable
        columns={mydata({ refreshData: loadData })}
        data={courseBenefits}
        onSearch={setSearchQuery}
        isLoading={loading}
        pageCount={pageCount}
        currentPage={page}
        onPageChange={setPage}
      />
    </section>
  )
}
