"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Swal from "sweetalert2";
import {
  DragDropContext,
  Droppable,
  Draggable,
  DropResult,
} from "@hello-pangea/dnd";
import { GripVertical, Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type FeatureDoc = {
  _id: string;
  items?: {
    titleText: string;
    subHeading: string;
    description: string;
    image: string;
  }[];
};

interface FeatureItem {
  _id: string;
  parentId: string;
  titleText: string;
  subHeading: string;
  description: string;
  image: string;
}

interface FeatureItemPayload {
  titleText: string;
  subHeading: string;
  description: string;
  image: string;
}

interface FeatureTableProps {
  features: FeatureDoc[];
  onDelete: (featureId: string) => void;
}

function safeFlatten(features: FeatureDoc[]): FeatureItem[] {
  if (!Array.isArray(features)) return [];
  return features.flatMap((feature) => {
    const items = Array.isArray(feature.items) ? feature.items : [];
    return items.map((item, idx) => ({
      _id: `${feature._id}-${idx}`,
      parentId: feature._id,
      titleText: item.titleText ?? "",
      subHeading: item.subHeading ?? "",
      description: item.description ?? "",
      image: item.image ?? "",
    }));
  });
}

const FeatureTable: React.FC<FeatureTableProps> = ({ features, onDelete }) => {
  const [flattenedItems, setFlattenedItems] = useState<FeatureItem[]>([]);
  const [originalOrder, setOriginalOrder] = useState<string[]>([]);

  useEffect(() => {
    const flatItems = safeFlatten(features);
    setFlattenedItems(flatItems);
    setOriginalOrder(flatItems.map((i) => i._id));
  }, [features]);

  const isOrderChanged = useMemo(() => {
    return flattenedItems.some((item, index) => item._id !== originalOrder[index]);
  }, [flattenedItems, originalOrder]);

  const handleDragEnd = (result: DropResult) => {
    if (!result.destination) return;
    const items = Array.from(flattenedItems);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);
    setFlattenedItems(items);
  };

  const handleSaveOrder = async () => {
    if (flattenedItems.length === 0) return;

    const grouped: Record<string, FeatureItemPayload[]> = {};
    flattenedItems.forEach((item) => {
      if (!grouped[item.parentId]) grouped[item.parentId] = [];
      grouped[item.parentId].push({
        titleText: item.titleText,
        subHeading: item.subHeading,
        description: item.description,
        image: item.image,
      });
    });

    try {
      for (const featureId of Object.keys(grouped)) {
        const res = await fetch(`/api/integrated/feature-section/${featureId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            featureId,
            items: grouped[featureId],
          }),
        });
        if (!res.ok) {
          const err = await res.json().catch(() => ({}));
          throw new Error(err?.error || `Save failed (${res.status})`);
        }
      }

      setOriginalOrder(flattenedItems.map((i) => i._id));
      Swal.fire({
        icon: "success",
        title: "Order saved",
        showConfirmButton: false,
        timer: 1500,
      });
    } catch (err) {
      console.error("Failed to save order:", err);
      Swal.fire({
        icon: "error",
        title: "Could not save order",
        text: err instanceof Error ? err.message : "Try again.",
      });
    }
  };

  const handleDelete = (featureId: string) => {
    Swal.fire({
      title: "Delete this section?",
      text: "This removes the whole feature block from the database.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      confirmButtonText: "Yes, delete",
    }).then((result) => {
      if (result.isConfirmed) {
        onDelete(featureId);
        Swal.fire({
          icon: "success",
          title: "Deleted",
          showConfirmButton: false,
          timer: 1200,
        });
      }
    });
  };

  const hasNoDocuments = !Array.isArray(features) || features.length === 0;
  const hasDocumentsButNoRows = features.length > 0 && flattenedItems.length === 0;

  if (hasNoDocuments || hasDocumentsButNoRows) {
    return (
      <Card className="border-dashed border-border/80 bg-muted/15 shadow-none">
        <CardHeader className="text-center">
          <CardTitle className="text-lg">
            {hasNoDocuments ? "No feature sections yet" : "No items in this section"}
          </CardTitle>
          <CardDescription className="mx-auto max-w-md">
            {hasNoDocuments
              ? "Create a section and add feature cards (title, image, copy). They appear on the integrated program pages."
              : "Your database has a section record but no cards. Edit the section to add items, or create a new section."}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap justify-center gap-3 pb-8">
          <Button type="button" asChild>
            <Link href="/admin/integrated/feature-section/create">+ Create feature section</Link>
          </Button>
          {hasDocumentsButNoRows && features[0]?._id ? (
            <Button type="button" variant="outline" asChild>
              <Link href={`/admin/integrated/feature-section/edit/${features[0]._id}`}>Open edit — add items</Link>
            </Button>
          ) : null}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {isOrderChanged ? (
        <div className="flex flex-wrap items-center gap-3 rounded-lg border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-sm dark:bg-amber-500/15">
          <span className="text-foreground">You reordered rows. Save to persist.</span>
          <Button type="button" size="sm" onClick={handleSaveOrder}>
            Save order
          </Button>
        </div>
      ) : null}

      <div className="max-w-full min-w-0 overflow-x-auto rounded-xl border border-border/80 bg-card shadow-sm">
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="feature-table">
            {(provided) => (
              <table
                ref={provided.innerRef}
                {...provided.droppableProps}
                className="w-full min-w-[720px] caption-bottom border-collapse text-sm"
              >
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="h-10 w-10 px-2 pl-3 text-left align-middle" aria-hidden />
                    <th className="h-10 min-w-[8rem] px-2 text-left align-middle text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Title
                    </th>
                    <th className="h-10 min-w-[7rem] px-2 text-left align-middle text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Subheading
                    </th>
                    <th className="h-10 min-w-[12rem] px-2 text-left align-middle text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Description
                    </th>
                    <th className="h-10 w-[7rem] px-2 text-left align-middle text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Image
                    </th>
                    <th className="h-10 min-w-[11rem] px-2 pr-3 text-right align-middle text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {flattenedItems.map((item, index) => (
                    <Draggable key={item._id} draggableId={item._id} index={index}>
                      {(dragProvided, snapshot) => (
                        <tr
                          ref={dragProvided.innerRef}
                          {...dragProvided.draggableProps}
                          className={cn(
                            "border-b border-border/80 transition-colors hover:bg-muted/40",
                            snapshot.isDragging && "bg-muted/80 shadow-md"
                          )}
                        >
                          <td
                            className="w-10 cursor-grab p-2 pl-3 align-middle active:cursor-grabbing"
                            {...dragProvided.dragHandleProps}
                            aria-label="Drag to reorder"
                          >
                            <GripVertical className="size-4 text-muted-foreground" />
                          </td>
                          <td className="max-w-[14rem] p-2 align-top text-sm font-medium">
                            <span className="line-clamp-2">{item.titleText || "—"}</span>
                          </td>
                          <td className="max-w-[12rem] p-2 align-top text-sm text-muted-foreground">
                            <span className="line-clamp-2">{item.subHeading || "—"}</span>
                          </td>
                          <td className="max-w-[20rem] whitespace-normal p-2 align-top text-sm">
                            <span className="line-clamp-3 text-muted-foreground">{item.description || "—"}</span>
                          </td>
                          <td className="p-2 align-top">
                            {item.image ? (
                              <img
                                src={item.image}
                                alt=""
                                className="h-16 w-24 rounded-md border border-border object-cover"
                              />
                            ) : (
                              <span className="text-xs text-muted-foreground">—</span>
                            )}
                          </td>
                          <td className="whitespace-nowrap p-2 pr-3 text-right align-middle">
                            <div className="flex flex-nowrap items-center justify-end gap-2">
                              <Button type="button" size="sm" variant="outline" className="h-8 shrink-0 gap-1" asChild>
                                <Link href={`/admin/integrated/feature-section/edit/${item.parentId}`}>
                                  <Pencil className="size-3.5" />
                                  Edit
                                </Link>
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="destructive"
                                className="h-8 shrink-0 gap-1"
                                onClick={() => handleDelete(item.parentId)}
                              >
                                <Trash2 className="size-3.5" />
                                Delete
                              </Button>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </tbody>
              </table>
            )}
          </Droppable>
        </DragDropContext>
      </div>
      <p className="text-xs text-muted-foreground">
        Drag rows to reorder. Edit opens the parent section; delete removes the entire section from the database.
      </p>
    </div>
  );
};

export default FeatureTable;
