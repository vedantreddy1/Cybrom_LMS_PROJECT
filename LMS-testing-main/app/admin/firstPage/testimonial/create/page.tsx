"use client";

import React, { useEffect, useState } from "react";
import { useForm, Controller, useFieldArray } from "react-hook-form";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import Link from "next/link";
import DynamicProgramSelector from "@/components/DynamicProgramSelector";

import { fetchPrograms } from "@/app/admin/programs/components/actions";


// ---------- Types ----------
type ItemType = {
  slug: string;
  bgcolor: string;
  branch: string;
  logo?: File | string | null;
  image?: File | string | null;
   name: string;
   designation:string;
};

type RootValues = {
  title: string;
  description: string;
};

type TypeSlug = { title: string; slug: string };
type Subprogram = { title: string; slug: string; types: TypeSlug[] };
type ShorttermProgram = { title: string; slug: string };
type Program = {
  slug: string;
  title: string;
  subprograms: Subprogram[];
  shorttermprograms: ShorttermProgram[];
};

export default function TestimonialItemForm() {
  const { register, handleSubmit, control, setValue, watch } = useForm<{
    items: ItemType[];
    page?: string;
    program?: string;
    subprogram?: string;
    type?: string;
    shortterm?: string;
  }>({
    defaultValues: {
      items: [
        { slug: "",name:"", bgcolor: "#ffffff", branch: "", logo: null, image: null,designation:"" },
      ],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "items",
  });

  const [rootData, setRootData] = useState<RootValues>({
    title: "",
    description: "",
  });
  const [testimonial, setTestimonial] = useState([]);
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const router = useRouter();
  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

  // 🔹 Uploads
  const uploadToCloudinary = async (file: File, folder: string) => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);
    const response = await axios.post(`${api}/api/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data?.secure_url;
  };

  // 🔹 Load Testimonial
  const loadTestimonial = async () => {
    try {
      const response = await axios.get(`${api}/api/testimonial`);
      setTestimonial(response?.data?.data);
    } catch (err) {
      toast.error("Failed to load root testimonial ❌");
    }
  };

  const loadPrograms = async () => {
    setLoading(true);
    try {
      const programs = await fetchPrograms();
   
      setPrograms(programs);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch programs");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTestimonial();
    loadPrograms();
  }, []);
   useEffect(() => {

    loadPrograms();
  }, []);

  // 🔹 Keep items[0].slug updated with final selection
  const selectedProgram = watch("program");
  const selectedSubprogram = watch("subprogram");
  const selectedType = watch("type");
  const selectedShortterm = watch("shortterm");

  useEffect(() => {
    const finalSlug =
      selectedType ||
      selectedSubprogram ||
      selectedProgram ||
      selectedShortterm ||
      "";

    setValue("items.0.slug", finalSlug, { shouldValidate: true });
  }, [selectedProgram, selectedSubprogram, selectedType, selectedShortterm, setValue]);

  // 🔹 Create Root Testimonial
  const createRootTestimonial = async () => {
    if (!rootData.title || !rootData.description) {
      toast.error("Please enter title and description");
      return;
    }
    try {
      const response = await axios.post(`${api}/api/testimonial`, {
        title: rootData.title,
        description: rootData.description,
      });
      toast.success(response.data.message || "Root testimonial created ✅");
      router.push("/admin/firstPage/testimonial");
    } catch (err) {
      toast.error("Failed to create root testimonial ❌");
    }
    setDialogOpen(false);
  };

  // 🔹 Submit Items
  const onSubmit = async (data: { items: ItemType[] }) => {
    setLoading(true);
    try {
      for (const item of data.items) {
        let logoUrl: string | undefined;
        let imageUrl: string | undefined;

        if (item.logo && typeof item.logo !== "string") {
          logoUrl = await uploadToCloudinary(item.logo, "companies");
        }
        if (item.image && typeof item.image !== "string") {
          imageUrl = await uploadToCloudinary(item.image, "students");
        }

        await axios.post(`${api}/api/testimonialitem`, {
          slug: item.slug,
          bgcolor: item.bgcolor,
          branch: item.branch,
          logo: logoUrl,
          image: imageUrl,
          name:item.name
        });
      }

      toast.success("✅ All TestimonialItems created successfully");
      router.push("/admin/firstPage/testimonial");
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to create TestimonialItems");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="p-3 max-w-full mx-auto">
      <header>
        <Card className="w-full rounded-md mb-3">
          <CardHeader className=" flex items-center justify-between">
            <section>
              <Button>
                <Link href="/admin/firstPage/testimonial">
                  Testimonial Table
                </Link>
              </Button>
            </section>
          </CardHeader>
        </Card>
      </header>

      {/* Dialog for title & description */}
      {testimonial.length != 1 && (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button className="mb-4">Add Title & Description</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Root Testimonial</DialogTitle>
              <DialogDescription>
                Enter title and description for the testimonial.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 mt-2">
              <div>
                <Label className="pb-1">Title</Label>
                <Input
                  value={rootData.title}
                  onChange={(e) =>
                    setRootData({ ...rootData, title: e.target.value })
                  }
                />
              </div>
              <div>
                <Label className="pb-1">Description (optional)</Label>
                <Input
                  value={rootData.description}
                  onChange={(e) =>
                    setRootData({ ...rootData, description: e.target.value })
                  }
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={() => setDialogOpen(false)}>Close</Button>
              <Button onClick={createRootTestimonial}>Submit</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {fields.map((field, index) => {
          const watchedLogo = watch(`items.${index}.logo`);
          const watchedImage = watch(`items.${index}.image`);
          return (
            <Card key={field.id} className="p-6 rounded-2xl shadow-md mb-4">
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* 🔹 Dynamic Slug Selector */}
                  {/* <div className="col-span-3">
                    <DynamicProgramSelector
                      control={control}
                      programs={programs}
                    />
                  </div> */}
<div>
                    <Label className="pb-2">Name</Label>
                    <Input
                      {...register(`items.${index}.name`)}
                      placeholder="Enter name"
                    />
                  </div>
                  <div>
                    <Label className="pb-2">designation</Label>
                    <Input
                      {...register(`items.${index}.designation`)}
                      placeholder="Enter designation"
                    />
                  </div>
                  
                  {/* Branch */}
                  <div>
                    <Label className="pb-2">Branch</Label>
                    <Input
                      {...register(`items.${index}.branch`)}
                      placeholder="Enter branch"
                    />
                  </div>

                  {/* Background color */}
                  <div>
                    <Label className="pb-2">Background Color</Label>
                    <Input type="color" {...register(`items.${index}.bgcolor`)} />
                  </div>

                  {/* Logo */}
                  <div>
                    <Label className="pb-2">Company Logo</Label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file)
                          setValue(`items.${index}.logo`, file, {
                            shouldValidate: true,
                          });
                      }}
                    />
                    {watchedLogo && typeof watchedLogo !== "string" && (
                      <Image
                        src={URL.createObjectURL(watchedLogo)}
                        alt="Logo preview"
                        className="h-16 w-16 mt-2 object-contain"
                        width={50}
                        height={50}
                      />
                    )}
                  </div>

                  {/* Profile image */}
                  <div>
                    <Label className="pb-2">Profile Image</Label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file)
                          setValue(`items.${index}.image`, file, {
                            shouldValidate: true,
                          });
                      }}
                    />
                    {watchedImage && typeof watchedImage !== "string" && (
                      <Image
                        src={URL.createObjectURL(watchedImage)}
                        alt="Profile preview"
                        className="h-16 w-16 mt-2 object-contain"
                        width={50}
                        height={50}
                      />
                    )}
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button
                    type="button"
                    variant="destructive"
                    onClick={() => remove(index)}
                  >
                    Remove
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}

        <div className="flex gap-2">
          <Button
            type="button"
            onClick={() =>
              append({
                slug: "",
                name:"",
                bgcolor: "#ffffff",
                branch: "",
                logo: null,
                image: null,
                designation:""
              })
            }
          >
            ➕ Add Another Student
          </Button>
          <Button type="submit" disabled={loading}>
            {loading ? "Submitting..." : "✅ Create All Items"}
          </Button>
        </div>
      </form>
    </section>
  );
}
