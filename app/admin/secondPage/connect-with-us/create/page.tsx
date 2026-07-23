"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Trash2, Upload } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type ContactWith = {
    logo?: string; // Changed to string (URL from Cloudinary)
    title?: string;
    subtitle?: string;
};

type ConnectWithUsForm = {
    maintitle?: string;
    logo?: string; // Changed to string (URL from Cloudinary)
    title?: string;
    description?: string;
    // name?: string;
    // email?: string;
    // contact?: string;
    // course?: string;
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

export default function ConnectWithUsForm() {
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
    const [uploadingLogo, setUploadingLogo] = useState(false);
    const [uploadingBg, setUploadingBg] = useState(false);
    const [uploadingContactLogos, setUploadingContactLogos] = useState<{ [key: number]: boolean }>({});
    const router = useRouter();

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

            const result = await uploadToCloudinary(file, "connect-with-us/logos");
            setValue("logo", result.secure_url);
            toast.success("Logo uploaded successfully!");
        } catch (error) {
            console.error("Logo upload failed:", error);
            toast.error("Logo upload failed");
            setPreviewLogo(null);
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
            setPreviewBg(null);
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

            const result = await uploadToCloudinary(file, "connect-with-us/contact-logos");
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
            const response = await axios.post(`${api}/api/secondPage/connectwithus`, data);
            toast.success(response.data.message || 'Form created successfully');
            router.push("/admin/secondPage/connect-with-us");
            reset();
            setPreviewLogo(null);
            setPreviewBg(null);
        } catch (error) {
            console.error("Form submission error:", error);
            toast.error("Form submission failed");
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="p-3">
            <Card className="max-w-full mx-auto mt-8 shadow-xl">
                <CardHeader>
                    <h2 className="text-2xl font-bold">Connect With Us Form</h2>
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
                            {previewLogo && (
                                <img src={previewLogo} alt="Preview" className="mt-2 h-20 object-cover rounded" />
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

                        {/* Contact Details */}
                        <Label className="text-lg font-semibold -m-b-3">Contact Form</Label>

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
                            {previewBg && (
                                <img src={previewBg} alt="Preview" className="mt-2 h-20 object-cover rounded" />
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
                                <div key={field.id} className="border p-4 rounded-lg mb-3 relative">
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
                                        className="mt-2"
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
                                disabled={fields.length >= 3}
                                onClick={() => append({ logo: "", title: "", subtitle: "" })}
                            >
                                <Plus className="w-4 h-4 mr-2" /> Add More
                            </Button>
                        </div>

                        {/* Map URL */}
                        <div>
                            <Label className="pb-2">Map URL
                            </Label>

                            <Input {...register("mapurl")} placeholder="Enter Google Maps URL <iframe> ... </iframe>" />
                        </div>

                        {/* Submit */}
                        <div className="flex items-center justify-end">
                            <Button
                                type="submit"
                                className="w-fit"
                                disabled={loading || uploadingLogo || uploadingBg || Object.values(uploadingContactLogos).some(Boolean)}
                            >
                                {loading ? 'Submitting...' : "✅ Create & Save"}
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </section>
    );
}