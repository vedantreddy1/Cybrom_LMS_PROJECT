"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { DataTable } from "@/components/ui/data-table";
import { toast } from "sonner";
import { getNews, createNews, updateNews, deleteNews } from "./newsApi";

type NewsType = { _id?: string; image: string; url: string; createdAt?: string };

export default function NewsPage() {
  const [news, setNews] = useState<NewsType[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [formData, setFormData] = useState({ image: "", url: "" });
  const [selected, setSelected] = useState<NewsType | null>(null);
  const [openAdd, setOpenAdd] = useState(false);
  const [openEdit, setOpenEdit] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const fetchNews = async () => {
    setLoading(true);
    try {
      const data = await getNews();
      setNews(data);
    } catch {
      toast.error("Failed to load news");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews();
  }, []);

  // 🔹 Cloudinary Upload Handler
  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    const data = new FormData();
    data.append("file", file);

    try {
      const res = await axios.post("/api/upload", data);
      const imageUrl = res.data.secure_url;
      setFormData((prev) => ({ ...prev, image: imageUrl }));
      toast.success("Image uploaded!");
    } catch (err) {
      console.error(err);
      toast.error("Upload failed");
    } finally {
      setUploading(false);
    }
  };

  // 🔹 Create
  const handleCreate = async () => {
    try {
      if (!formData.image) return toast.error("Please upload an image");
      await createNews(formData);
      toast.success("News added successfully!");
      setFormData({ image: "", url: "" });
      setOpenAdd(false);
      fetchNews();
    } catch {
      toast.error("Failed to create news");
    }
  };

  // 🔹 Edit
  const handleEdit = async () => {
    if (!selected?._id) return;
    try {
      await updateNews(selected._id, formData);
      toast.success("News updated!");
      setOpenEdit(false);
      setSelected(null);
      setFormData({ image: "", url: "" });
      fetchNews();
    } catch {
      toast.error("Failed to update news");
    }
  };

  // 🔹 Delete
  const handleDelete = async () => {
    if (!selected?._id) return;
    try {
      await deleteNews(selected._id);
      toast.success("News deleted!");
      setOpenDelete(false);
      setSelected(null);
      fetchNews();
    } catch {
      toast.error("Failed to delete news");
    }
  };

  const columns = [
    {
      accessorKey: "image",
      header: "Image",
      cell: ({ row }: any) => (
        <img
          src={row.original.image}
          alt="news"
          className="w-16 h-16 object-cover rounded-md"
        />
      ),
    },
    {
      accessorKey: "url",
      header: "URL",
      cell: ({ row }: any) => (
        <a
          href={row.original.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:underline"
        >
          {row.original.url}
        </a>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }: any) =>
        new Date(row.original.createdAt).toLocaleString(),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }: any) => (
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setSelected(row.original);
              setFormData({
                image: row.original.image,
                url: row.original.url,
              });
              setOpenEdit(true);
            }}
          >
            Edit
          </Button>
          <Button
            size="sm"
            variant="destructive"
            onClick={() => {
              setSelected(row.original);
              setOpenDelete(true);
            }}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-semibold">📰 News Management</h1>
        <Button onClick={() => setOpenAdd(true)}>+ Add News</Button>
      </div>

      <DataTable columns={columns} data={news} loading={loading} />

      {/* ➕ Add Modal */}
      <Dialog open={openAdd} onOpenChange={setOpenAdd}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add News</DialogTitle>
            <DialogDescription>Upload image and add link below</DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div>
              <Label>Image Upload</Label>
              <Input type="file" accept="image/*" onChange={handleFileChange} />
              {uploading && <p className="text-sm text-gray-500 mt-1">Uploading...</p>}
              {formData.image && (
                <img
                  src={formData.image}
                  alt="preview"
                  className="w-24 h-24 rounded-md mt-2 object-cover"
                />
              )}
            </div>
            <div>
              <Label>News URL</Label>
              <Input
                placeholder="https://example.com"
                value={formData.url}
                onChange={(e) =>
                  setFormData({ ...formData, url: e.target.value })
                }
              />
            </div>
          </div>

          <DialogFooter>
            <Button onClick={handleCreate} disabled={uploading}>
              {uploading ? "Uploading..." : "Save"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ✏️ Edit Modal */}
      <Dialog open={openEdit} onOpenChange={setOpenEdit}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit News</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <Label>Change Image</Label>
              <Input type="file" accept="image/*" onChange={handleFileChange} />
              {uploading && <p className="text-sm text-gray-500 mt-1">Uploading...</p>}
              {formData.image && (
                <img
                  src={formData.image}
                  alt="preview"
                  className="w-24 h-24 rounded-md mt-2 object-cover"
                />
              )}
            </div>
            <div>
              <Label>News URL</Label>
              <Input
                value={formData.url}
                onChange={(e) =>
                  setFormData({ ...formData, url: e.target.value })
                }
              />
            </div>
          </div>
          <DialogFooter>
            <Button onClick={handleEdit} disabled={uploading}>
              {uploading ? "Uploading..." : "Update"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* 🗑 Delete Modal */}
      <Dialog open={openDelete} onOpenChange={setOpenDelete}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setOpenDelete(false)}
            >
              Cancel
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
