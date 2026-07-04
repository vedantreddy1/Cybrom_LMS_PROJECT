"use client";
import { ColumnDef } from "@tanstack/react-table";
import { Checkbox } from "@/components/ui/checkbox"; // ✅ Use correct Checkbox component
import ActionsCell from "./actionCell";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

type ContactWith = {
    logo?: string; // Changed to string (URL from Cloudinary)
    title?: string;
    subtitle?: string;
};

type ConnectWithUsForm = {
   _id?:string;
    maintitle?: string;
    logo?: string; // Changed to string (URL from Cloudinary)
    title?: string;
    description?: string;
    bgimage?: string; // Changed to string (URL from Cloudinary)
    checkbox?: {
        check?: boolean;
        title?: string;
        link?: string;
    };
    button?: string;
    contactwith: ContactWith[];
    mapurl?: string;
};

export const mydata = ({
  refreshData,
}: {
  refreshData: () => void;
}): ColumnDef<ConnectWithUsForm>[] => [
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
      accessorKey: "logo",
      header: "Logo",
    },
    {
      accessorKey: "maintitle",
      header: "Main Title",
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
      cell: ({ row }) => <div className="lowercase">{row.getValue("title")}</div>
    },
    {
      id: "actions",
      header: "Actions",
      cell: ({ row }) => {
        const contact = row.original
        return <ActionsCell contactwith={contact} refreshData={refreshData} />
      },
    },

  ];
