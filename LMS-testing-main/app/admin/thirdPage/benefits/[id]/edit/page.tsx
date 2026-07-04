"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Plus, Trash2 } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
import { useParams, useRouter } from "next/navigation";

type CardType = {
    title: string;
    description: string;
    image: string | File | null;
    bgimage: string | File | null;
};

type BenefitFormValues = {
    title: string;
    description: string;
    cards: CardType[];
};

export default function BenefitEdit() {
    const params = useParams();
    const id = params.id as string;
    const router = useRouter();
    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

    const { register, handleSubmit, control, reset, setValue, watch } =
        useForm<BenefitFormValues>();

    const { fields, append, remove } = useFieldArray({
        control,
        name: "cards",
    });

    const [loading, setLoading] = useState(false);

    // Fetch benefit data
    const fetchData = async () => {
        try {
            const res = await axios.get(`${api}/api/thirdpage/benefits/${id}`);
            reset(res.data.data); // pre-fill form with existing data
        } catch (err) {
            console.error("Error fetching benefit:", err);
        }
    };

    useEffect(() => {
        fetchData();
    }, [id, reset]);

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

    const onSubmit = async (data: BenefitFormValues) => {
        try {
            setLoading(true);

            const cardsWithUrls = await Promise.all(
                data.cards.map(async (card) => {
                    let imageUrl = card.image;
                    let bgUrl = card.bgimage;

                    if (card.image instanceof File) {
                        imageUrl = await uploadToCloudinary(card.image);
                    }
                    if (card.bgimage instanceof File) {
                        bgUrl = await uploadToCloudinary(card.bgimage);
                    }

                    return {
                        ...card,
                        image: imageUrl,
                        bgimage: bgUrl,
                    };
                })
            );

            const finalData = { ...data, cards: cardsWithUrls };

            const res = await axios.patch(`${api}/api/thirdpage/benefits/${id}`, finalData);
            toast.success(res.data.message || "Benefit updated successfully");
            router.push("/admin/thirdPage/benefits"); // redirect back to list
        } catch (error) {
            console.error("Error updating benefit:", error);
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

                {/* Cards */}
                <div>
                    <h2 className="text-lg font-semibold mb-3">Cards</h2>
                    {fields.map((field, index) => {
                        const imageFile = watch(`cards.${index}.image`);
                        const bgFile = watch(`cards.${index}.bgimage`);

                        return (
                            <Card key={field.id} className="mb-4">
                                <CardHeader className="flex justify-between items-center">
                                    <span className="font-medium">Card {index + 1}</span>
                                    <Button
                                        type="button"
                                        variant="destructive"
                                        onClick={() => remove(index)}
                                    >
                                        <Trash2 className="w-4 h-4" /> Remove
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
                                    <div>
                                        <Label className="pb-2">Image</Label>
                                        <Input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                setValue(
                                                    `cards.${index}.image`,
                                                    e.target.files ? e.target.files[0] : null
                                                )
                                            }
                                        />
                                        {imageFile &&
                                            (typeof imageFile === "string" ? (
                                                <img
                                                    src={imageFile}
                                                    alt="Existing"
                                                    className="mt-2 w-32 h-32 object-cover rounded"
                                                />
                                            ) : (
                                                <img
                                                    src={URL.createObjectURL(imageFile)}
                                                    alt="Preview"
                                                    className="mt-2 w-32 h-32 object-cover rounded"
                                                />
                                            ))}
                                    </div>
                                    <div>
                                        <Label className="pb-2">Background Image</Label>
                                        <Input
                                            type="file"
                                            accept="image/*"
                                            onChange={(e) =>
                                                setValue(
                                                    `cards.${index}.bgimage`,
                                                    e.target.files ? e.target.files[0] : null
                                                )
                                            }
                                        />
                                        {bgFile &&
                                            (typeof bgFile === "string" ? (
                                                <img
                                                    src={bgFile}
                                                    alt="Existing"
                                                    className="mt-2 w-32 h-32 object-cover rounded"
                                                />
                                            ) : (
                                                <img
                                                    src={URL.createObjectURL(bgFile)}
                                                    alt="Preview"
                                                    className="mt-2 w-32 h-32 object-cover rounded"
                                                />
                                            ))}
                                    </div>
                                </CardContent>
                            </Card>
                        );
                    })}

                    <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                            append({
                                title: "",
                                description: "",
                                image: null,
                                bgimage: null,
                            })
                        }
                    >
                        <Plus className="w-4 h-4 mr-2" /> Add Card
                    </Button>
                </div>

                {/* Submit */}
                <Button type="submit" disabled={loading}>
                    {loading ? "Updating..." : "💾 Update"}
                </Button>
            </form>
        </section>
    );
}
