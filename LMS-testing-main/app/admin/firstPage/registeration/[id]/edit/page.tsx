"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerFormSchema, RegisterFormType } from "@/lib/validations/registerFormSchema";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import axios from "axios";
import { toast } from "sonner";
import { useParams, useRouter } from "next/navigation";

export default function UpdateRegisterFormPage() {
  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormType>({
    resolver: zodResolver(registerFormSchema),
  });

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
  const { id } = useParams(); // grab dynamic id from URL
  const router = useRouter();

  const [loading, setLoading] = useState(true);

  // Fetch form details
  useEffect(() => {
    const fetchForm = async () => {
      try {
        const res = await axios.get(`${api}/api/firstpage/registerformui/${id}`);
        const form = res.data.data;

        // Prefill form
        reset({
          title: form.title,
          buttontext: form.buttontext,
          description: form.description,
        });
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch form data");
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchForm();
  }, [id, reset, api]);

  const onSubmit = async (data: RegisterFormType) => {
    try {
      const res = await axios.patch(`${api}/api/firstpage/registerformui/${id}`, data);
      toast.success(res.data.message || "Form updated successfully");
      router.push("/admin/firstpage/registeration");
    } catch (error) {
      console.error(error);
      toast.error("Update failed");
    }
  };

  if (loading) return <p className="text-center py-10">Loading...</p>;

  return (
    <section className="h-140 flex items-center justify-center">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full md:w-2xl mx-auto">
        {/* Title */}
        <div>
          <Label className="pb-2">Title</Label>
          <Input {...register("title")} placeholder="Enter title" />
          {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
        </div>

        {/* Button Text */}
        <div>
          <Label className="pb-2">Button Text</Label>
          <Input {...register("buttontext")} placeholder="Enter button text" />
          {errors.buttontext && (
            <p className="text-red-500 text-sm">{errors.buttontext.message}</p>
          )}
        </div>

        {/* Description */}
        <div>
          <Label className="pb-2">Description</Label>
          <Textarea {...register("description")} placeholder="Enter description" />
          {errors.description && (
            <p className="text-red-500 text-sm">{errors.description.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? "Updating..." : "Update"}
        </Button>
      </form>
    </section>
  );
}
