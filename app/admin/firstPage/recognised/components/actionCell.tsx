'use client'
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

type RecognizeFormData = {
  _id: string
  maintitle?: string
  subtitle?: string
  logo: { logo?: FileList }[]
  title?: string
  description?: string
  button?: string
  buttonlink?: string
  certificate?: FileList
  seal?: FileList
  bgimage?: FileList
  cards: { icon?: FileList; title?: string; description?: string }[]
  otherrecognizetitle?: string
  companylogos: { logo?: FileList }[]
}

const ActionsCell = ({ recognised, refreshData }: { recognised: RecognizeFormData; refreshData: () => void }) => {
  const router = useRouter();
  const id = recognised._id;
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const handleDelete = async (id: string) => {
    try {
      const res = await axios.delete(`${api}/api/firstpage/recognised/${id}`);
      toast(res.data.message || "Recognised deleted successfully");
      refreshData();
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete Recognised.");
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
        <DropdownMenuItem onClick={() => router.push(`/admin/firstPage/recognised/update/view/${id}`)}>
          <Eye className="mr-2 h-4 w-4" /> View
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push(`/admin/firstPage/recognised/update/edit/${id}`)}>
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
