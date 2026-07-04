'use client'
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

/** Table row: only `_id` is used for navigation and delete. */
type AdmissionTableRow = {
  _id: string;
};

const ActionsCell = ({ alumni, refreshData }: { alumni: AdmissionTableRow; refreshData: () => void }) => {
  const router = useRouter();
  const id = alumni._id;

  const handleDelete = async (id: string) => {
    try {
      const res = await axios.delete(`/api/secondPage/admissionprocess/${id}`);
      toast(res.data.message || "Admission Process deleted successfully");
      refreshData();
    } catch (err) {
      console.error(err);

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
        <DropdownMenuItem onClick={() => router.push(`/admin/secondPage/admissionprocess/update/view/${id}`)}>
          <Eye className="mr-2 h-4 w-4" /> View
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push(`/admin/secondPage/admissionprocess/update/edit/${id}`)}>
          <Edit className="mr-2 h-4 w-4" /> Update
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={() => { handleDelete(id) }}
          className="text-destructive focus:text-destructive"
        >
          <Trash className="mr-2 h-4 w-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ActionsCell;
