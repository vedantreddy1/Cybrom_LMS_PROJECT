'use client'
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

type whyusFormData = {
  _id: string;
  slug: string;
  heading: string;
  companylogo: { file: File | null }[];
  whyus: {
    logo: File | null;
    title: string;
    description: string;
  }[];
  buttontext: string;
  buttonlink: string;
  image: File | null;
  bgimage: File | null;
};

const ActionsCell = ({ whyus, refreshData }: { whyus: whyusFormData; refreshData: () => void }) => {
  const router = useRouter();
  const id = whyus._id;

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const handleDelete = async (id: string) => {
    try {
      const res = await axios.delete(`${api}/api/homepage/whyus/${id}`);
      toast(res.data.message || "whyus details deleted successfully");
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
        <DropdownMenuItem onClick={() => router.push(`/admin/homepage/whyus/${id}/view`)}>
          <Eye className="mr-2 h-4 w-4" /> View
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push(`/admin/homepage/whyus/${id}/edit`)}>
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
