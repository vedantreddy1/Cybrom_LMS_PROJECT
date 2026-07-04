"use client";

import { DataTable } from "@/components/ui/data-tables";
import React, { useEffect, useState } from "react";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash } from "lucide-react";
import axios from "axios";
import { Card, CardHeader } from "@/components/ui/card";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ArrowUpDown } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

type SignUpFormValues = {
  _id: string;
  name: string;
  email: string;
  contact: string;
};

export default function UsersTable() {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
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
        response = await axios.post(
          `${api}/api/authentication/signup/${searchQuery}`,
        );
        setUsers(response.data?.data || []);

        setPageCount(1); // when searching, probably only 1 page
      } else {
        response = await axios.get(
          `${api}/api/authentication/signup?page=${page}&limit=5`,
        );
        setUsers(response.data.users || []);

        setPageCount(response.data?.totalPages || 1);
      }
    } catch (error: any) {
      toast.error(error.response.data.message || "Failed to load users ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: any) => {
    try {
      const res = await axios.delete(`${api}/api/authentication/signup/${id}`);
      toast(res.data.message || "✅Contact deleted successfull");
      loadData();
    } catch (err) {
      console.error(err);
    }
  };

  const column: ColumnDef<SignUpFormValues>[] = [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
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
      accessorKey: "name",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Name
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="uppercase">{row.getValue("name")}</div>
      ),
    },
    {
      accessorKey: "email",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Email
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="uppercase">{row.getValue("email")}</div>
      ),
    },
    {
      accessorKey: "contact",
      header: ({ column }) => {
        return (
          <Button
            variant="ghost"
            onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
          >
            Contact
            <ArrowUpDown />
          </Button>
        );
      },
      cell: ({ row }) => (
        <div className="uppercase">{row.getValue("contact")}</div>
      ),
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const users = row.original;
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

              {/* <DropdownMenuItem
                                onClick={() =>
                                    router.push(`/admin/thirdPage/users/${users._id}/view`)
                                }
                            >
                                <Eye className="mr-2 h-4 w-4" /> View
                            </DropdownMenuItem> */}
              <DropdownMenuItem
                onClick={() => router.push(`/admin/users/${users._id}/access`)}
              >
                🔐 Manage Access
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => router.push(`/authentication/${users._id}`)}
              >
                <Edit className="mr-2 h-4 w-4" /> Update
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => handleDelete(users._id)}>
                <Trash className="mr-2 h-4 w-4" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  useEffect(() => {
    loadData();
  }, [page, searchQuery]);

  return (
    <section className="p-3 w-full">
      <header>
        <Card className="w-full rounded-md mb-3">
          <CardHeader className="font-bold text-xl flex items-center justify-between">
            <div className="text-gray-500">
              <Link href="/authentication/signup/signuptable">
                All Registered users
              </Link>
            </div>
          </CardHeader>
        </Card>
      </header>

      <DataTable
        columns={column}
        data={users}
        onSearch={handleSearch}
        isLoading={loading}
        pageCount={pageCount}
        currentPage={page}
        onPageChange={setPage} // remove the throw
      />
    </section>
  );
}
