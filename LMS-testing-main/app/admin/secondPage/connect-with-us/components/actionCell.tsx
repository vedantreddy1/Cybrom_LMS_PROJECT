'use client'
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Edit, Eye, MoreHorizontal, Trash } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

type ContactWith = {
  logo?: string; // Changed to string (URL from Cloudinary)
  title?: string;
  subtitle?: string;
};

type ConnectWithUsForm = {
  _id?: string;
  maintitle?: string;
  logo?: string; // Changed to string (URL from Cloudinary)
  title?: string;
  description?: string;
  name?: string;
  email?: string;
  contact?: string;
  course?: string;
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

const ActionsCell = ({ contactwith, refreshData }: { contactwith: ConnectWithUsForm; refreshData: () => void }) => {
  const router = useRouter();
  const id = contactwith._id;
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const handleDelete = async () => {
    try {
      const res = await axios.delete(`${api}/api/secondPage/connectwithus/${id}`);
      toast(res.data.message || "Student details deleted successfull")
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
        <DropdownMenuItem onClick={() => router.push(`/admin/secondPage/connect-with-us/update/view/${id}`)}>
          <Eye className="mr-2 h-4 w-4" /> View
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => router.push(`/admin/secondPage/connect-with-us/update/edit/${id}`)}>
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
