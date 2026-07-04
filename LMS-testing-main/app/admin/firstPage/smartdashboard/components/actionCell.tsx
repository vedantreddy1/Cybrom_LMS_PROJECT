'use client'
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

type Content = {
  title: string;
  description: string;
  image: File | null;
  imageUrl?: string;
};

type SmartDashboardForm = {
  _id : string
  slug: string;
  title: string;
  description: string;
  contents: Content[];
};

const ActionsCell = ({ smartdashboard, refreshData }: { smartdashboard: SmartDashboardForm; refreshData: () => void }) => {
  const router = useRouter();
  const id = smartdashboard._id;
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const handleDelete = async (id: string) => {
    try {
      const res = await axios.delete(`${api}/api/smartdashboard/${id}`);
      toast.success(res.data.message || "Smart Dashboard deleted successfully");
      refreshData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete Smart Dashboard.");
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
        <DropdownMenuItem onClick={() => router.push(`/admin/firstPage/smartdashboard/update/view/${id}`)}>
          <Eye className="mr-2 h-4 w-4" /> View
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push(`/admin/firstPage/smartdashboard/update/edit/${id}`)}>
          <Edit className="mr-2 h-4 w-4" /> Update
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => { handleDelete(id) }}>
          <Trash className="mr-2 h-4 w-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ActionsCell;
