'use client';

import { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "sonner";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "next/navigation";

import {
    DndContext,
    closestCenter,
    PointerSensor,
    useSensor,
    useSensors,
    DragEndEvent,
} from "@dnd-kit/core";
import {
    arrayMove,
    SortableContext,
    horizontalListSortingStrategy,
    useSortable,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card, CardHeader } from "@/components/ui/card";
import Link from "next/link";

type ImageObj = {
    _id?: string;
    url: string;
};

export default function ViewCarouselPage() {
    const [images, setImages] = useState<ImageObj[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const params = useParams();
    const router = useRouter();
    const carouselId = params?.id;
    const api = process.env.NEXT_PUBLIC_BASE_URL || "https://cybrom.com";

    // --- Fetch carousel ---
    useEffect(() => {
        const fetchData = async () => {
            if (!carouselId) return;
            try {
                const res = await axios.get(`${api}/api/homepage/home-crousel/${carouselId}`);
                setImages(res.data.images || []);
            } catch (err) {
                console.error(err);
                toast.error("Failed to load carousel");
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [carouselId]);

    // --- Drag & Drop ---
    const sensors = useSensors(useSensor(PointerSensor));

    const handleDragEnd = (event: DragEndEvent) => {
        const { active, over } = event;
        if (!over || active.id === over.id) return;

        const oldIndex = images.findIndex((img) => img._id === active.id || img.url === active.id);
        const newIndex = images.findIndex((img) => img._id === over.id || img.url === over.id);

        setImages((prev) => arrayMove(prev, oldIndex, newIndex));
    };

    // --- Save new order ---
    const handleSaveOrder = async () => {
        setSaving(true);
        try {
            await axios.patch(`${api}/api/homepage/home-crousel/${carouselId}`, { images });
            toast.success("Image order updated!");
            router.back();
        } catch (err) {
            console.error(err);
            toast.error("Failed to save order");
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div className="max-w-full mx-auto p-6 space-y-4">
            <header>
                <Card className="w-full rounded-md mb-3">
                    <CardHeader className='font-bold flex text-sm flex-col items-start justify-between'>
                        <Button>
                            <Link href='/admin/homepage/home-crousel'>Home-Crousel Table</Link>
                        </Button>
                        <h2 className="text-xs font-semibold text-[#df9620]">
                            Drag and drop the images below to change their display order. Click “Save Order” to update the carousel.
                        </h2>
                    </CardHeader>
                </Card>
            </header>

            <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
                <SortableContext items={images.map((img) => img._id || img.url)} strategy={horizontalListSortingStrategy}>
                    <div className="flex gap-4 h-auto w-full flex-wrap">
                        {images.map((img) => (
                            <SortableItem key={img._id || img.url} img={img} />
                        ))}
                    </div>
                </SortableContext>
            </DndContext>

            <Button
                onClick={handleSaveOrder}
                className="w-fit"
                disabled={saving}
            >
                {saving ? "Saving..." : "✅ Save Order"}
            </Button>
        </div>
    );
}

// --- Sortable Item ---
type SortableItemProps = {
    img: ImageObj;
};

function SortableItem({ img }: SortableItemProps) {
    const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: img._id || img.url });
    const style = { transform: CSS.Transform.toString(transform), transition };

    return (
        <section>
            <div
                ref={setNodeRef}
                style={style}
                {...attributes}
                {...listeners}
                className="w-25 h-25 rounded-md border overflow-hidden p-1 relative cursor-grab"
            >
                <Image
                    src={img.url}
                    alt="Carousel image"
                    width={120}
                    height={120}
                    className="object-contain w-full rounded-md h-full"
                />
            </div>
        </section>
    );
}
