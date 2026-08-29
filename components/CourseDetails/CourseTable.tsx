"use client";

import { useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { toast } from "sonner"; // ✅ import toast
import Swal from "sweetalert2";

export interface CourseTableItem {
  _id: string;
  title: string;
  programTitle?: string;
  type?: string;
  duration?: {
    course: string;
    internship: string;
    total: string;
  };
  overview?: {
    title?: string;
    sections?: { heading?: string; description?: string }[];
  };
  projectsAndCases?: {
    title?: string;
    items?: { icon?: string; label?: string }[];
  };
  benefits?: {
    title?: string;
    items?: { icon?: string; label?: string }[];
  };
  toolsAndTechnologies?: {
    title?: string;
    items?: { name?: string; media?: string }[];
  };
}

export default function CourseTable({ data }: { data: CourseTableItem[] }) {
  const [rows, setRows] = useState<CourseTableItem[]>(data ?? []);


useEffect(() => {
  setRows(data ?? []);
}, [data]);
const handleDelete = async (id: string) => {
  const result = await Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  });

  if (result.isConfirmed) {
    try {
      const res = await fetch(`/api/coursedetails/${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const err = await res.text();
        throw new Error(err || "Failed to delete");
      }

      setRows((prev) => prev.filter((item) => item._id !== id));
      Swal.fire("Deleted!", "Course has been deleted.", "success");
    } catch (err: any) {
      console.error(err);
      Swal.fire("Error!", err.message || "Error deleting course", "error");
    }
  }
};

  const columns: ColumnDef<CourseTableItem>[] = [
    // {
    //   accessorKey: "title",
    //   header: "Course Title",
    // },
    // {
    //   accessorKey: "programTitle",
    //   header: "Program",
    // },
    {
      accessorKey: "type",
      header: "Course Name",
    },
   
   
    
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => (
        <div className="flex gap-2">
          <Link href={`/admin/course-details/edit/${row.original._id}`}>
            <Button variant="outline" size="sm">
              Edit
            </Button>
          </Link>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(row.original._id)}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ];

  return <DataTable columns={columns} data={rows} />;
}
