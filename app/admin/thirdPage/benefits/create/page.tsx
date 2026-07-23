"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type CardType = {
  title: string;
  description: string;
  image: string;   // Cloudinary URL
  bgimage: string; // Cloudinary URL
};

type BenefitFormValues = {
  title: string;
  description: string;
  cards: CardType[];
};

export default function BenefitForm() {
  const { register, handleSubmit, control, reset, setValue, watch } =
    useForm<BenefitFormValues>({
      defaultValues: {
        title: "",
        description: "",
        cards: [{ title: "", description: "", image: "", bgimage: "" }],
      },
    });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "cards",
  });

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState<{ [key: string]: boolean }>({});

  // Upload function
  const uploadToCloudinary = async (file: File, folder = "benefits") => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    const response = await axios.post(`${api}/api/upload`, formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    return response.data?.secure_url;
  };

  // Handle immediate upload on file selection
  const handleFileUpload = async (
    file: File,
    index: number,
    field: "image" | "bgimage"
  ) => {
    if (!file) return;
    try {
      setUploading((prev) => ({ ...prev, [`${index}-${field}`]: true }));
      const url = await uploadToCloudinary(file, "benefits");
      setValue(`cards.${index}.${field}`, url);
      toast.success(`${field === "image" ? "Image" : "Background"} uploaded`);
    } catch (err) {
      toast.error("Upload failed");
      console.error(err);
    } finally {
      setUploading((prev) => ({ ...prev, [`${index}-${field}`]: false }));
    }
  };

  const route = useRouter();
  const onSubmit = async (data: BenefitFormValues) => {
    try {
      setLoading(true);
      const res = await axios.post(`${api}/api/thirdpage/benefits`, data);
      toast.success(res.data.message || "Benefit section created successfully");
      reset();
      route.push("/admin/thirdPage/benefits");
    } catch (error) {
      console.error("Error saving data:", error);
      toast.error("Failed to save");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="p-3">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 p-6 max-w-full mx-auto"
      >
        {/* Main title */}
        <div>
          <Label htmlFor="title" className="pb-2">
            Title
          </Label>
          <Input id="title" {...register("title")} placeholder="Enter title" />
        </div>

        {/* Main description */}
        <div>
          <Label htmlFor="description" className="pb-2">
            Description
          </Label>
          <Textarea
            id="description"
            {...register("description")}
            placeholder="Enter description"
          />
        </div>

        {/* Cards section */}
        <div>
          <h2 className="text-lg font-semibold mb-3">Cards</h2>
          {fields.map((field, index) => {
            const imageUrl = watch(`cards.${index}.image`);
            const bgUrl = watch(`cards.${index}.bgimage`);

            return (
              <Card key={field.id} className="mb-4">
                <CardHeader className="flex justify-between items-center">
                  <span className="font-medium">Card {index + 1}</span>
                  <Button
                    type="button"
                    variant="destructive"
                    size="icon"
                    onClick={() => remove(index)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label className="pb-2">Title</Label>
                    <Input
                      {...register(`cards.${index}.title`)}
                      placeholder="Card title"
                    />
                  </div>
                  <div>
                    <Label className="pb-2">Description</Label>
                    <Textarea
                      {...register(`cards.${index}.description`)}
                      placeholder="Card description"
                    />
                  </div>

                  {/* Image */}
                  <div>
                    <Label className="pb-2">Image</Label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        e.target.files &&
                        handleFileUpload(e.target.files[0], index, "image")
                      }
                      disabled={uploading[`${index}-image`]}
                    />
                    {uploading[`${index}-image`] && (
                      <p className="text-sm text-blue-600">Uploading...</p>
                    )}
                    {imageUrl && (
                      <img
                        src={imageUrl}
                        alt="Preview"
                        className="mt-2 w-32 h-32 object-cover rounded"
                      />
                    )}
                  </div>

                  {/* Background Image */}
                  <div>
                    <Label className="pb-2">Background Image</Label>
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={(e) =>
                        e.target.files &&
                        handleFileUpload(e.target.files[0], index, "bgimage")
                      }
                      disabled={uploading[`${index}-bgimage`]}
                    />
                    {uploading[`${index}-bgimage`] && (
                      <p className="text-sm text-blue-600">Uploading...</p>
                    )}
                    {bgUrl && (
                      <img
                        src={bgUrl}
                        alt="Preview"
                        className="mt-2 w-32 h-32 object-cover rounded"
                      />
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}

          <Button
            type="button"
            variant="outline"
            onClick={() =>
              append({ title: "", description: "", image: "", bgimage: "" })
            }
          >
            <Plus className="w-4 h-4 mr-2" /> Add Card
          </Button>
        </div>

        {/* Submit */}
        <Button type="submit" disabled={loading}>
          {loading ? "Saving..." : "✅ Create Submit"}
        </Button>
      </form>
    </section>
  );
}
