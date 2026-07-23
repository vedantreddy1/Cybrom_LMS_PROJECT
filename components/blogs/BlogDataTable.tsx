"use client";

import React, { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import axios from "axios";
import Link from "next/link";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  image: string;
}

interface Props {
  categoryId: string;
}

export default function BlogDataTable({ categoryId }: Props) {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  const fetchBlogs = async () => {
    try {
      const res = await axios.get(`/api/categories/${categoryId}/blogs`);
      setBlogs(res.data);
    } catch (error) { 
      console.error(error);
    }
  };

  const handleDelete = async (blogId: string) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;
    await axios.delete(`/api/categories/${categoryId}/blogs/${blogId}`);
    fetchBlogs();
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Slug</TableHead>
          <TableHead>Image</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {blogs.map((blog) => (
          <TableRow key={blog._id}>
            <TableCell>{blog.title}</TableCell>
            <TableCell>{blog.slug}</TableCell>
            <TableCell>
              {blog.image && <img src={blog.image} alt={blog.title} className="w-16 h-16 rounded" />}
            </TableCell>
            <TableCell className="space-x-2">
              <Link href={`/admin/categories/${categoryId}/blogs/${blog._id}`}>
                <Button>Edit</Button>
              </Link>
              <Button variant="destructive" onClick={() => handleDelete(blog._id)}>
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
