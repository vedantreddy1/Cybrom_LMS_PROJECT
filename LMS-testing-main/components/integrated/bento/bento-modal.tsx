"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import BentoForm from "./bento-form";

export default function BentoModal({
  open,
  setOpen,
  initialData,
  refresh,
}: any) {
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="max-w-xl">
        <DialogHeader>
          <DialogTitle>
            {initialData ? "Edit Bento" : "Create Bento"}
          </DialogTitle>
        </DialogHeader>

        <BentoForm
          initialData={initialData}
          onSuccess={() => {
            setOpen(false);
            refresh();
          }}
        />
      </DialogContent>
    </Dialog>
  );
}
