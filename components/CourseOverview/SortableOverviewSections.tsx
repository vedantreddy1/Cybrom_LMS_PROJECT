"use client";

import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function SortableOverviewItem({
  item,
  index,
  register,
  remove,
  compact,
}: {
  item: { id: string };
  index: number;
  register: any;
  remove: (i: number) => void;
  compact?: boolean;
}) {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      className={cn(
        "mb-2 border border-border/70 !gap-2 py-3 shadow-none",
        compact ? "p-3" : "p-4"
      )}
    >
      <div
        {...attributes}
        {...listeners}
        className={cn(
          "cursor-grab text-muted-foreground",
          compact ? "text-xs" : "text-sm"
        )}
      >
        ⠿ Drag
      </div>

      <Input
        {...register(`overview.sections.${index}.heading`)}
        placeholder="Heading"
        className={cn("mt-2", compact && "h-9 text-sm")}
      />
      <Textarea
        {...register(`overview.sections.${index}.description`)}
        placeholder="Description"
        className={cn(
          "mt-2",
          compact ? "min-h-[70px] resize-y text-sm" : "min-h-[88px]"
        )}
      />

      <Button
        type="button"
        variant="destructive"
        size={compact ? "sm" : "sm"}
        className={cn("mt-2", compact && "h-8 text-xs")}
        onClick={() => remove(index)}
      >
        Remove section
      </Button>
    </Card>
  );
}

export default function SortableOverviewSections({
  fields,
  move,
  append,
  register,
  remove,
  compact,
}: {
  fields: { id: string }[];
  move: (from: number, to: number) => void;
  append: (v: { heading: string; description: string }) => void;
  register: any;
  remove: (i: number) => void;
  compact?: boolean;
}) {
  const sensors = useSensors(useSensor(PointerSensor));

  return (
    <div className={cn(compact ? "space-y-2" : "space-y-4 pl-5")}>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={(e) => {
          const { active, over } = e;
          if (active.id !== over?.id && over?.id) {
            const oldIndex = fields.findIndex((i) => i.id === active.id);
            const newIndex = fields.findIndex((i) => i.id === over?.id);
            move(oldIndex, newIndex);
          }
        }}
      >
        <SortableContext items={fields} strategy={verticalListSortingStrategy}>
          {fields.map((item, index) => (
            <SortableOverviewItem
              key={item.id}
              item={item}
              index={index}
              register={register}
              remove={remove}
              compact={compact}
            />
          ))}
        </SortableContext>
      </DndContext>

      <Button
        type="button"
        variant="secondary"
        size={compact ? "sm" : "default"}
        className={compact ? "h-8 text-xs" : undefined}
        onClick={() => append({ heading: "", description: "" })}
      >
        Add section
      </Button>
    </div>
  );
}
