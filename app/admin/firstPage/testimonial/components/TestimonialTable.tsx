'use client'
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import {
    Card,
    CardHeader,
    CardContent,
} from "@/components/ui/card"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import Link from "next/link"
import { Button } from '@/components/ui/button'
import { toast } from 'sonner'
import Image from 'next/image'
import { Edit, MoreHorizontal, Trash, Plus } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from '@/components/ui/input'

export default function FaqTableDataTable(){
    const [testimonialData, setTestimonialData] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [searchQuery, setSearchQuery] = useState<string>("")
    const [page, setPage] = useState(1)
    const [pageCount, setPageCount] = useState(1)

    // Update Dialog state
    const [selectedItem, setSelectedItem] = useState<any | null>(null)
    const [formData, setFormData] = useState<any>({
        slug: '',
        branch: '',
        bgcolor: '',
        logo: null,
        image: null,
    })
    const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState(false)
    
    // Add Testimonial Dialog state
    const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)
    const [addFormData, setAddFormData] = useState<any>({
        slug: '',
        branch: '',
        bgcolor: '#000000',
        logo: null,
        image: null,
    })

    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

    const loadData = async () => {
        setLoading(true)
        try {
            let response
            if (searchQuery.trim()) {
                response = await axios.post(`${api}/api/testimonial/${searchQuery}`)
                setTestimonialData(response.data?.data || [])
                setPageCount(1)
            } else {
                response = await axios.get(`${api}/api/testimonial?page=${page}&limit=5`)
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

    useEffect(() => {
        loadData()
    }, [page, searchQuery])

    const handleDelete = async (slug: string) => {
        if (!slug) {
            toast.error("Invalid testimonial slug")
            return
        }

        if (!confirm("Are you sure you want to delete this testimonial?")) {
            return
        }

        try {
            // Get parent slug from first testimonial data
            const parentSlug = testimonialData[0]?.slug
            if (!parentSlug) {
          
                return null;
            }

            const response = await axios.delete(`${api}/api/testimonial/${parentSlug}?childSlug=${slug}`)
            toast.success(response.data?.message || "Testimonial deleted successfully ✅")
            loadData()
        } catch (error: any) {
            console.error("Delete error:", error)
            toast.error(error.response?.data?.message || "Delete failed ❌")
        }
    }

    const handleEditClick = (item: any) => {
        setSelectedItem(item)
        setFormData({
            slug: item.slug || '',
            branch: item.branch || '',
            bgcolor: item.bgcolor || '#000000',
            logo: null,
            image: null,
        })
        setIsUpdateDialogOpen(true)
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, files } = e.target
        if (files && files.length > 0) {
            setFormData({ ...formData, [name]: files[0] })
        } else {
            setFormData({ ...formData, [name]: value })
        }
    }

    const handleAddChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, files } = e.target
        if (files && files.length > 0) {
            setAddFormData({ ...addFormData, [name]: files[0] })
        } else {
            setAddFormData({ ...addFormData, [name]: value })
        }
    }

    const handleUpdate = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!selectedItem || !formData.slug.trim()) {
            toast.error("Please fill in required fields")
            return
        }

        try {
            const form = new FormData()
            form.append("slug", formData.slug.trim())
            form.append("branch", formData.branch.trim())
            form.append("bgcolor", formData.bgcolor)
            if (formData.logo) form.append("logo", formData.logo)
            if (formData.image) form.append("image", formData.image)
   
            const response = await axios.post(`${api}/api/testimonial`, form, {
                headers: { "Content-Type": "multipart/form-data" }
            })

            toast.success(response.data?.message || "Updated successfully ✅")
            closeUpdateDialog()
            loadData()
        } catch (error: any) {
            console.error("Update error:", error)
            toast.error(error.response?.data?.message || "Update failed ❌")
        }
    }

    const handleAddTestimonial = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!addFormData.slug.trim() || !addFormData.branch.trim()) {
            toast.error("Please fill in required fields (slug and branch)")
            return
        }

        try {
            const form = new FormData()
            form.append("slug", addFormData.slug.trim())
            form.append("branch", addFormData.branch.trim())
            form.append("bgcolor", addFormData.bgcolor)
            if (addFormData.logo) form.append("logo", addFormData.logo)
            if (addFormData.image) form.append("image", addFormData.image)

            // Get parent slug for adding nested testimonial
            const parentSlug = addFormData.slug
            if (!parentSlug) {
                toast.error("No parent testimonial found. Please create a main testimonial first.")
                return
            }
      
            const response = await axios.post(`${api}/api/testimonial`, form, {
                headers: { "Content-Type": "multipart/form-data" }
            })

            toast.success(response.data?.message || "Testimonial added successfully ✅")
            closeAddDialog()
            loadData()
        } catch (error: any) {
            console.error("Add testimonial error:", error)
            toast.error(error.response?.data?.message || "Failed to add testimonial ❌")
        }
    }

    const closeUpdateDialog = () => {
        setIsUpdateDialogOpen(false)
        setSelectedItem(null)
        setFormData({ slug: "", branch: "", bgcolor: "#000000", logo: null, image: null })
    }

    const closeAddDialog = () => {
        setIsAddDialogOpen(false)
        setAddFormData({ slug: "", branch: "", bgcolor: "#000000", logo: null, image: null })
    }

    // Get nested testimonials safely
    const nestedTestimonials = testimonialData[0]?.testimonials || []

    return (
        <section className="p-3 w-full">
            <Card className="w-full rounded-md mb-3">
                <CardHeader className="flex flex-row items-center justify-between space-y-0">
                    <div className="flex gap-2">
                        <Button disabled={testimonialData.length >= 1}>
                            <Link href="/admin/firstPage/testimonial/create">Add New Main Testimonial</Link>
                        </Button>
                        
                        <Button 
                            onClick={() => setIsAddDialogOpen(true)}
                            disabled={testimonialData.length === 0}
                            variant="outline"
                        >
                            <Plus className="mr-2 h-4 w-4" />
                            Add Testimonial Item
                        </Button>
                    </div>
                </CardHeader>
            </Card>
            <CardContent className="overflow-x-auto mt-5 rounded-md border">
                <table className="min-w-full table-auto border-collapse border overflow-hidden rounded-md border-gray-200">
                    <thead>
                        <tr className="bg-gray-50">
                            <th className="border p-2 text-left">Slug</th>
                            <th className="border p-2 text-left">Branch</th>
                            <th className="border p-2 text-left">Background</th>
                            <th className="border p-2 text-left">Logo</th>
                            <th className="border p-2 text-left">Student</th>
                            <th className="border p-2 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {nestedTestimonials.length > 0 ? (
                            nestedTestimonials.map((item: any, index: number) => (
                                <tr key={`${item.slug}-${index}`} className="hover:bg-gray-50">
                                    <td className="border p-2">{item.slug || 'N/A'}</td>
                                    <td className="border p-2">{item.branch || 'N/A'}</td>
                                    <td className="border p-2 font-semibold" style={{ color: item.bgcolor || '#000' }}>
                                        {item.bgcolor || 'N/A'}
                                    </td>
                                    <td className="border p-2">
                                        {item.logo ? (
                                            <Image
                                                src={item.logo}
                                                alt="logo"
                                                height={40}
                                                width={40}
                                                className="object-contain w-10 h-10"
                                            />
                                        ) : (
                                            <div className="w-10 h-10 bg-gray-200 rounded flex items-center justify-center text-xs">No Logo</div>
                                        )}
                                    </td>
                                    <td className="border p-2">
                                        {item.image ? (
                                            <Image
                                                src={item.image}
                                                alt="student"
                                                height={40}
                                                width={40}
                                                className="object-cover w-10 h-10 rounded-full"
                                            />
                                        ) : (
                                            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-xs">No Image</div>
                                        )}
                                    </td>
                                    <td className="text-center border">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>

                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>

                                                <DropdownMenuItem onClick={() => handleEditClick(item)}>
                                                    <Edit className="mr-2 h-4 w-4" /> Update
                                                </DropdownMenuItem>

                                                <DropdownMenuItem 
                                                    onClick={() => handleDelete(item.slug)}
                                                    className="text-red-600"
                                                >
                                                    <Trash className="mr-2 h-4 w-4" /> Delete
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={6} className="text-center p-8 text-gray-500">
                                    {testimonialData.length === 0 
                                        ? "No main testimonial found. Please create one first." 
                                        : "No testimonial items found. Click 'Add Testimonial Item' to create one."
                                    }
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </CardContent>

            {/* Update Dialog */}
            <Dialog open={isUpdateDialogOpen} onOpenChange={setIsUpdateDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Update Testimonial Item</DialogTitle>
                    </DialogHeader>
                    <form className="space-y-4" onSubmit={handleUpdate}>
                        <div>
                            <label className="block text-sm font-medium mb-1">Slug * (Read-only)</label>
                            <Input
                                name="slug"
                                type="text"
                                value={formData.slug}
                                className="w-full bg-gray-100"
                                disabled
                                title="Slug cannot be changed during update"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Branch *</label>
                            <Input
                                name="branch"
                                type="text"
                                value={formData.branch}
                                onChange={handleChange}
                                className="w-full"
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Background Color</label>
                            <Input
                                name="bgcolor"
                                type="color"
                                value={formData.bgcolor}
                                onChange={handleChange}
                                className="w-full h-10"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Company Logo</label>
                            <Input
                                name="logo"
                                type="file"
                                onChange={handleChange}
                                accept="image/*"
                                className="w-full"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Student Image</label>
                            <Input
                                name="image"
                                type="file"
                                onChange={handleChange}
                                accept="image/*"
                                className="w-full"
                            />
                        </div>
                        <div className="flex justify-end gap-2 pt-4">
                            <Button type="button" variant="outline" onClick={closeUpdateDialog}>
                                Cancel
                            </Button>
                            <Button type="submit">Update</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>

            {/* Add Testimonial Dialog */}
            <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add New Testimonial Item</DialogTitle>
                    </DialogHeader>
                    <form className="space-y-4" onSubmit={handleAddTestimonial}>
                        <div>
                            <label className="block text-sm font-medium mb-1">Slug *</label>
                            <Input
                                name="slug"
                                type="text"
                                value={addFormData.slug}
                                onChange={handleAddChange}
                                className="w-full"
                                required
                                placeholder="Enter unique slug"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Branch *</label>
                            <Input
                                name="branch"
                                type="text"
                                value={addFormData.branch}
                                onChange={handleAddChange}
                                className="w-full"
                                required
                                placeholder="Enter branch name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Background Color</label>
                            <Input
                                name="bgcolor"
                                type="color"
                                value={addFormData.bgcolor}
                                onChange={handleAddChange}
                                className="w-full h-10"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Company Logo</label>
                            <Input
                                name="logo"
                                type="file"
                                onChange={handleAddChange}
                                accept="image/*"
                                className="w-full"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Student Image</label>
                            <Input
                                name="image"
                                type="file"
                                onChange={handleAddChange}
                                accept="image/*"
                                className="w-full"
                            />
                        </div>
                        <div className="flex justify-end gap-2 pt-4">
                            <Button type="button" variant="outline" onClick={closeAddDialog}>
                                Cancel
                            </Button>
                            <Button type="submit">Add Testimonial</Button>
                        </div>
                    </form>
                </DialogContent>
            </Dialog>
        </section>
    )
}

