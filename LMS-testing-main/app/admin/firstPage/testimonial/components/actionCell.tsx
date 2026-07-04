'use client'
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

type FormValues = {
  _id: string;
  slug: string;
  bgcolor: string;
  branch: string;
  logo?: File | string | null;
  image?: File | string | null;
};

const ActionsCell = ({ testimonial, refreshData }: { testimonial: FormValues; refreshData: () => void }) => {
  const router = useRouter();
  const id = testimonial._id;
  const api = process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://cybrom.com";

  const handleDelete = async () => {
    try {
      const res = await axios.delete(`${api}/api/testimonialitem/${id}`);
      toast.success(res.data.message || "TestimonialItem deleted successfully ✅");
      refreshData();
    } catch (err: any) {
      console.error(err);
      toast.error(err?.response?.data?.message || "Failed to delete TestimonialItem ❌");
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
        <DropdownMenuItem onClick={() => router.push(`/admin/firstPage/testimonial/update/view/${id}`)}>
          <Eye className="mr-2 h-4 w-4" /> View
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push(`/admin/firstPage/testimonial/update/edit/${id}`)}>
          <Edit className="mr-2 h-4 w-4" /> Update
        </DropdownMenuItem>
        <DropdownMenuItem onClick={handleDelete}>
          <Trash className="mr-2 h-4 w-4" /> Delete
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ActionsCell;
