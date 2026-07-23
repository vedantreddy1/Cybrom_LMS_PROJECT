"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import type { AlumniAdminRow } from "./columns";

const ActionsCell = ({
  alumni,
  refreshData,
}: {
  alumni: AlumniAdminRow;
  refreshData: () => void;
}) => {
  const router = useRouter();
  const id = alumni._id;

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  const handleDelete = async (deleteId: string) => {
    try {
      const res = await axios.delete(`${api}/api/alumni/${deleteId}`);
      toast.success(res.data.message || "Alumni section deleted successfully");
      refreshData();
    } catch {
      toast.error("Failed to delete alumni section.");
    }
  };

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
          onClick={() =>
            router.push(`/admin/firstPage/alumni/update/view/${id}`)
          }
        >
          <Eye className="mr-2 h-4 w-4" /> View
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() =>
            router.push(`/admin/firstPage/alumni/update/edit/${id}`)
          }
        >
          <Edit className="mr-2 h-4 w-4" /> Update
        </DropdownMenuItem>
        <DropdownMenuItem
          className="text-destructive focus:text-destructive"
          onClick={() => handleDelete(id)}
        >
          <Trash className="mr-2 h-4 w-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ActionsCell;
