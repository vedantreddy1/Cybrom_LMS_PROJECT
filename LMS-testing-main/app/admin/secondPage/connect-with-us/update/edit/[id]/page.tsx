"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Upload, Loader2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { useRouter, useParams } from "next/navigation";

type ContactWith = {
  logo?: string;
  title?: string;
  subtitle?: string;
};

type ConnectWithUsForm = {
  maintitle?: string;
  logo?: string;
  title?: string;
  description?: string;
  name?: string;
  email?: string;
  contact?: string;
  course?: string;
  bgimage?: string;
  checkbox?: {
    check?: boolean;
    title?: string;
    link?: string;
  };
  button?: string;
  contactwith: ContactWith[];
  mapurl?: string;
};

export default function ConnectWithUsUpdateForm() {
  const { register, handleSubmit, control, reset, setValue, watch } = useForm<ConnectWithUsForm>({
    defaultValues: {
      contactwith: [{ logo: "", title: "", subtitle: "" }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "contactwith",
  });

  const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";
  const [previewLogo, setPreviewLogo] = useState<string | null>(null);
  const [previewBg, setPreviewBg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [fetchingData, setFetchingData] = useState(true);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [uploadingBg, setUploadingBg] = useState(false);
  const [uploadingContactLogos, setUploadingContactLogos] = useState<{ [key: number]: boolean }>({});
  const router = useRouter();
  const params = useParams();
  const id = params?.id; // Assuming the route is like /admin/update/[id]

  // Fetch existing data on component mount
  useEffect(() => {
    if (id) {
      fetchExistingData();
    }
  }, [id]);

  const fetchExistingData = async () => {
    try {
      setFetchingData(true);
      const response = await axios.get(`${api}/api/secondPage/connectwithus/${id}`);
      const data = response?.data?.data;

      // Reset form with fetched data
      reset({
        maintitle: data?.maintitle || "",
        logo: data.logo || "",
        title: data.title || "",
        description: data.description || "",
        name: data.name || "",
        email: data.email || "",
        contact: data.contact || "",
        course: data.course || "",
        bgimage: data.bgimage || "",
        checkbox: {
          check: data.checkbox?.check || false,
          title: data.checkbox?.title || "",
          link: data.checkbox?.link || "",
        },
        button: data.button || "",
        contactwith: data.contactwith && data.contactwith.length > 0
          ? data.contactwith
          : [{ logo: "", title: "", subtitle: "" }],
        mapurl: data.mapurl || "",
      });

      // Set preview images if they exist
      if (data.logo) {
        setPreviewLogo(data.logo);
      }
      if (data.bgimage) {
        setPreviewBg(data.bgimage);
      }

      toast.success("Data loaded successfully!");
    } catch (error) {
      console.error("Failed to fetch data:", error);
      toast.error("Failed to load existing data");
    } finally {
      setFetchingData(false);
    }
  };

  // Upload function for single files
  const uploadToCloudinary = async (file: File, folder: string = "connect-with-us") => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('folder', folder);

    const response = await axios.post(`${api}/api/upload`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });

    return response.data;
  };

  // Handle main logo upload
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingLogo(true);
      setPreviewLogo(URL.createObjectURL(file));

      const result = await uploadToCloudinary(file, "connect-with-us");
      setValue("logo", result.secure_url);
      toast.success("Logo uploaded successfully!");
    } catch (error) {
      console.error("Logo upload failed:", error);
      toast.error("Logo upload failed");
      setPreviewLogo(watch("logo") || null); // Revert to existing logo
    } finally {
      setUploadingLogo(false);
    }
  };

  // Handle background image upload
  const handleBgUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingBg(true);
      setPreviewBg(URL.createObjectURL(file));

      const result = await uploadToCloudinary(file, "connect-with-us/backgrounds");
      setValue("bgimage", result.url);
      toast.success("Background image uploaded successfully!");
    } catch (error) {
      console.error("Background upload failed:", error);
      toast.error("Background upload failed");
      setPreviewBg(watch("bgimage") || null); // Revert to existing image
    } finally {
      setUploadingBg(false);
    }
  };

  // Handle contact logo upload
  const handleContactLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setUploadingContactLogos(prev => ({ ...prev, [index]: true }));

      const result = await uploadToCloudinary(file, "connect-with-us");
      setValue(`contactwith.${index}.logo`, result.url);
      toast.success("Contact logo uploaded successfully!");
    } catch (error) {
      console.error("Contact logo upload failed:", error);
      toast.error("Contact logo upload failed");
    } finally {
      setUploadingContactLogos(prev => ({ ...prev, [index]: false }));
    }
  };

  const onSubmit = async (data: ConnectWithUsForm) => {
    try {
      setLoading(true);
      const response = await axios.patch(`${api}/api/secondPage/connectwithus/${id}`, data);
      toast.success(response.data.message || 'Form updated successfully');
      router.push("/admin/secondpage/connect-with-us");
    } catch (error) {
      console.error("Form update error:", error);
      toast.error("Form update failed");
    } finally {
      setLoading(false);
    }
  };

  // Show loading spinner while fetching data
  if (fetchingData) {
    return (
      <section className="p-3 flex items-center justify-center h-140">
        <div className="flex items-center gap-2">
          {/* <Loader2 className="w-6 h-6 animate-spin" /> */}
          <span>Loading form data...</span>
        </div>
      </section>
    );
  }

  return (
    <section className="p-3">
      <Card className="max-w-full mx-auto mt-8 shadow-xl">
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold">Update Connect With Us Form</h2>
            <Button
              variant="outline"
              onClick={() => router.push("/admin/secondpage/connect-with-us")}
            >
              Back to List
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Maintitle */}
            <div>
              <Label className='pb-1'>Maintitle</Label>
              <Input {...register("maintitle")} placeholder="Enter maintitle" />
            </div>

            {/* Logo */}
            <div>
              <Label className='pb-1'>Logo</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleLogoUpload}
                  disabled={uploadingLogo}
                />
                {uploadingLogo && (
                  <div className="flex items-center gap-2 text-sm text-blue-600">
                    <Upload className="w-4 h-4 animate-pulse" />
                    Uploading...
                  </div>
                )}
              </div>
              {(previewLogo || watch("logo")) && (
                <div className="mt-2">
                  <img
                    src={previewLogo || watch("logo")}
                    alt="Logo Preview"
                    className="h-20 object-cover rounded"
                  />
                </div>
              )}
            </div>

            {/* Title */}
            <div>
              <Label className='pb-1'>Title</Label>
              <Input {...register("title")} placeholder="Enter title" />
            </div>

            {/* Description */}
            <div>
              <Label className='pb-1'>Description</Label>
              <Textarea {...register("description")} placeholder="Enter description" />
            </div>

            {/* Background Image */}
            <div>
              <Label className="pb-2">Background Image</Label>
              <div className="flex items-center gap-2">
                <Input
                  type="file"
                  accept="image/*"
                  onChange={handleBgUpload}
                  disabled={uploadingBg}
                />
                {uploadingBg && (
                  <div className="flex items-center gap-2 text-sm text-blue-600">
                    <Upload className="w-4 h-4 animate-pulse" />
                    Uploading...
                  </div>
                )}
              </div>
              {(previewBg || watch("bgimage")) && (
                <div className="mt-2">
                  <img
                    src={previewBg || watch("bgimage")}
                    alt="Background Preview"
                    className="h-20 object-cover rounded border"
                  />
                </div>
              )}
            </div>

            {/* Checkbox */}
            <div className="space-y-2 w-full">
              <div className="flex w-2xl items-center justify-start ">
                <Label className="w-40 pb-2">Enable Checkbox</Label>
                <Input type="checkbox" {...register("checkbox.check")} />
              </div>
              <div>
                <Label className="w-40 pb-2">Checkbox Title</Label>
                <Input {...register("checkbox.title")} placeholder="Checkbox Title" />
              </div>
              <div>
                <Label className="w-40 pb-2">Checkbox Link</Label>
                <Input {...register("checkbox.link")} placeholder="Checkbox Link" />
              </div>
            </div>

            {/* Button */}
            <div>
              <Label className="pb-2">Button Text</Label>
              <Input {...register("button")} placeholder="Enter button text" />
            </div>

            {/* Dynamic ContactWith */}
            <div>
              <Label className="text-lg font-semibold">Contact With</Label>
              {fields.map((field, index) => (
                <div key={field.id} className="border p-4 rounded-lg mb-3 relative grid grid-cols-1 md:grid-cols-3 gap-5">
                  <div>
                    <Label className="pb-2 pt-2">Logo</Label>
                    <div className="flex items-center gap-2">
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleContactLogoUpload(e, index)}
                        disabled={uploadingContactLogos[index]}
                      />
                      {uploadingContactLogos[index] && (
                        <div className="flex items-center gap-2 text-sm text-blue-600">
                          <Upload className="w-4 h-4 animate-pulse" />
                          Uploading...
                        </div>
                      )}
                    </div>
                    {watch(`contactwith.${index}.logo`) && (
                      <img
                        src={watch(`contactwith.${index}.logo`)}
                        alt="Contact Logo Preview"
                        className="mt-2 h-16 object-cover rounded"
                      />
                    )}
                  </div>
                  <div>
                    <Label className="pb-2 pt-2">Title</Label>
                    <Input {...register(`contactwith.${index}.title`)} />
                  </div>
                  <div>
                    <Label className="pb-2 pt-2">Phone / Email</Label>
                    <Input {...register(`contactwith.${index}.subtitle`)} />
                  </div>
                  <Button
                    type="button"
                    variant="destructive"
                    size="sm"
                    className="mt-2 w-fit"
                    onClick={() => remove(index)}
                    disabled={fields.length === 1}
                  >
                    <Trash2 className="w-4 h-4 mr-2" /> Remove
                  </Button>
                </div>
              ))}
              <Button
                type="button"
                variant="secondary"
                onClick={() => append({ logo: "", title: "", subtitle: "" })}
              >
                <Plus className="w-4 h-4 mr-2" /> Add More
              </Button>
            </div>

            {/* Map URL */}
            <div>
              <Label className="pb-2">Map URL</Label>
              <Input {...register("mapurl")} placeholder="Enter Google Maps URL" />
            </div>

            {/* Submit */}
            <div className="flex items-center justify-between">
              <Button
                type="button"
                variant="outline"
                onClick={() => router.push("/admin/secondpage/connect-with-us")}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="w-fit"
                disabled={loading || uploadingLogo || uploadingBg || Object.values(uploadingContactLogos).some(Boolean)}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Updating...
                  </>
                ) : (
                  "✅ Update & Save"
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </section>
  );
}