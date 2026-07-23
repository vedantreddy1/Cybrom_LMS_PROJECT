"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerFormSchema, RegisterFormType } from "@/lib/validations/registerFormSchema";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { toast } from "sonner";


export default function RegisterFormComponent() {
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormType>({
    resolver: zodResolver(registerFormSchema),
  });

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com"

  const onSubmit = async (data: RegisterFormType) => {
    try {
      const res = await axios.post(`${api}/api/firstpage/registerformui`);
      toast.success(res.data.message || 'form ui created sucessfully')

    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 max-w-lg mx-auto">
      {/* Title */}
      <div>
        <Label>Title</Label>
        <Input {...register("title")} placeholder="Enter title" />
        {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
      </div>

      {/* Button Text */}
      <div>
        <Label>Button Text</Label>
        <Input {...register("buttontext")} placeholder="Enter button text" />
        {errors.buttontext && (
          <p className="text-red-500 text-sm">{errors.buttontext.message}</p>
        )}
      </div>

      {/* Description */}
      <div>
        <Label>Description</Label>
        <Textarea {...register("description")} placeholder="Enter description" />
        {errors.description && (
          <p className="text-red-500 text-sm">{errors.description.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit"}
      </Button>
    </form>
  );
}
