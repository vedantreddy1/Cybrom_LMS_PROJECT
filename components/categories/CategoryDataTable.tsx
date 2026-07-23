"use client";

import React, { useEffect, useState } from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import axios from "axios";

interface Category {
  _id: string;
  categoryName: string;
  slug: string;
  categoryImage: string;
}

export default function CategoryDataTable() {
  const [categories, setCategories] = useState<Category[]>([]);

  const fetchCategories = async () => {
    try {
      const res = await axios.get("/api/categories");
      setCategories(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return;
    await axios.delete(`/api/categories/${id}`);
    fetchCategories();
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Slug</TableHead>
          <TableHead>Image</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {categories.map((cat) => (
          <TableRow key={cat._id}>
            <TableCell>{cat.categoryName}</TableCell>
            <TableCell>{cat.slug}</TableCell>
            <TableCell>
              {cat.categoryImage && (
                <img src={cat.categoryImage} alt={cat.categoryName} className="w-16 h-16 rounded" />
              )}
            </TableCell>
            <TableCell className="space-x-2">
              <Link href={`/admin/categories/${cat._id}`}>
                <Button>Edit</Button>
              </Link>
              <Button variant="destructive" onClick={() => handleDelete(cat._id)}>
                Delete
              </Button>
              <Link href={`/admin/categories/${cat._id}/blogs`}>
                <Button>Blogs</Button>
              </Link>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
