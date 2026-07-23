"use client";

import { DataTable } from "@/components/ui/data-tables";
import { ColumnDef } from "@tanstack/react-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit, MoreHorizontal, Trash } from "lucide-react";
import axios from "axios";
import { Card, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ArrowUpDown } from "lucide-react";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { Advantage } from "@/types/advantage";

export default function AdvantagesTable() {
  const [advantages, setAdvantages] = useState<Advantage[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [pageCount, setPageCount] = useState(1);
  const router = useRouter();
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const loadData = async () => {
    setLoading(true);
    try {
      let response;
      if (searchQuery) {
        response = await axios.post(`${api}/api/thirdpage/advantages/${searchQuery}`);
        setAdvantages(response.data?.data || []);
        setPageCount(1);
      } else {
        response = await axios.get(`${api}/api/thirdpage/advantages?page=${page}&limit=5`);
        setAdvantages(response.data.data || []);
        setPageCount(response.data?.totalPages || 1);
      }
    } catch (err: any) {
      toast.error(err.response?.data?.message || "Failed to load ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${api}/api/thirdpage/advantages/${id}`);
      toast.success("Advantage deleted ✅");
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Columns without Checkbox
  const columns: ColumnDef<Advantage>[] = [
    {
      accessorKey: "heading",
      header: ({ column }) => (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Heading <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      ),
      cell: ({ row }) => <div className="font-medium">{row.getValue("heading")}</div>,
    },
    {
      accessorKey: "subHeading",
      header: "Sub Heading",
    },
    {
      accessorKey: "advantages",
      header: "Items",
      cell: ({ row }) => row.original.advantages?.length ?? 0,
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const adv = row.original;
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
                onClick={() => router.push(`/admin/thirdPage/advantages/edit/${adv._id}`)}
              >
                <Edit className="mr-2 h-4 w-4" /> Update
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleDelete(adv._id!)}>
                <Trash className="mr-2 h-4 w-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  useEffect(() => {
    loadData();
  }, [page, searchQuery]);

  return (
    <section className="p-3 w-full">
      <header>
        <Card className="w-full rounded-md mb-3">
          <CardHeader className="font-bold text-xl flex items-center justify-between">
            <Button>
              <Link href="/admin/thirdPage/advantages/create">Create Advantage</Link>
            </Button>
          </CardHeader>
        </Card>
      </header>

      <DataTable
        columns={columns}
        data={advantages}
        onSearch={setSearchQuery}
        isLoading={loading}
        pageCount={pageCount}
        currentPage={page}
        onPageChange={setPage}
      />
    </section>
  );
}
