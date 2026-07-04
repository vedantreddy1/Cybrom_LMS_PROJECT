'use client'
import axios from 'axios';
import { useParams } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"
const MainHeading = () => {
    const [open, setOpen] = useState(false);
    const [projects, setProjects] = useState<any>([]);
    const [loading, setLoading] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [form, setForm] = useState({ id: "", Heading: "", Subheading: "" });
    const params = useParams();
    const id = params.id as string;

    useEffect(() => {
        fetchProjects();
    }, []);

    const fetchProjects = async () => {
        const res = await fetch(`${api}/api/secondPage/projectstitle`);
        const data = await res.json();
        if (data.success) setProjects(data.data);
    };

    const handleSubmitTitle = async (e: any) => {
        e.preventDefault();
        const method = editMode ? "PUT" : "POST";
        const res = await fetch(`${api}/api/secondPage/projectstitle`, {
            method,
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });
        const data = await res.json();

        if (data.success) {
            toast.success(editMode ? "Projecttitle updated!" : "Projecttitle created!");
            setForm({ id: "", Heading: "", Subheading: "" });
            setOpen(false);
            setEditMode(false);
            fetchProjects();
        } else {
            toast.error(data.message || "Error saving project");
        }
    };

    const handleEdit = (p: any) => {
        setForm({ id: p._id, Heading: p.Heading, Subheading: p.Subheading });
        setEditMode(true);
        setOpen(true);
    };
    const handleDelete = async (p: any) => {
        try {
            const res = await axios.delete(`${api}/api/secondPage/projectstitle/${p._id}`)
            toast.success("Project Title deleted successfully");
            fetchProjects();
        } catch (error) {
        
        }
    };

    const loadData = async () => {
        setLoading(true)
        try {
            const response = await axios.get(`${api}/api/secondPage/projects/${id}`)
            // setProject(response.data?.data[0]?.tabs || [])
          
        }
        catch (error: any) {
          
            toast.error(error.response?.data?.message || "Failed to load projects ❌")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        loadData();
    }, [])
    return (
        <div>
            <div className="flex justify-between items-center">
                     <Dialog open={open} onOpenChange={setOpen}>
                         <DialogTrigger asChild>
                             <Button
                                 onClick={() => {
                                     setEditMode(false);
                                     setForm({ id: "", Heading: "", Subheading: "" });
                                 }}
                                 disabled={projects.length >= 1}
                             >
                                 + Add Project Title
                             </Button>
                         </DialogTrigger>
                         <DialogContent>
                             <DialogHeader>
                                 <DialogTitle>{editMode ? "Update Project Title" : "Create Project Title"}</DialogTitle>
                             </DialogHeader>

                             <form onSubmit={handleSubmitTitle} className="space-y-4">
                                 <Input
                                     placeholder="Heading"
                                     value={form.Heading}
                                     onChange={(e) => setForm({ ...form, Heading: e.target.value })}
                                     required
                                 />
                                 <Input
                                     placeholder="Subheading"
                                     value={form.Subheading}
                                     onChange={(e) => setForm({ ...form, Subheading: e.target.value })}
                                 />

                                 <Button type="submit" className="w-full">
                                     {editMode ? "Update" : "Create"}
                                 </Button>
                             </form>
                         </DialogContent>
                     </Dialog>
                 </div>

                 <div className="space-y-3 mt-3">
                     {projects.map((p: any) => (
                         <div
                             key={p._id}
                             className="p-4 border rounded flex justify-between items-center "
                         >
                             <div>
                                 <p className="font-semibold">Heading: {p.Heading}</p>
                                 <p className="text-sm">SubHeading: {p.Subheading}</p>
                             </div>
                             <div className="flex items-center gap-3">
                                 <Button variant="outline" onClick={() => handleEdit(p)}>
                                     Edit
                                 </Button>
                                 <Button variant="destructive" onClick={() => handleDelete(p)}>
                                     Delete
                                 </Button>
                             </div>
                         </div>
                     ))}
                 </div>
        </div>
    )
}

export default MainHeading