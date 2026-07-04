import Link from "next/link";
import VideoSectionForm from "@/components/firstPage/video-sections/Form";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Clapperboard } from "lucide-react";

export default function CreateVideoSection() {
  return (
    <div className="mx-auto min-h-screen w-full min-w-0 max-w-4xl space-y-6 p-4 sm:p-6">
      <Button variant="ghost" size="sm" className="w-fit gap-2 text-muted-foreground" asChild>
        <Link href="/admin/firstPage/video-sections">
          <ArrowLeft className="size-4" />
          Back to list
        </Link>
      </Button>

      <div className="flex gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-muted/40">
          <Clapperboard className="size-5 text-primary" aria-hidden />
        </div>
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight">New video section</h1>
          <p className="text-sm text-muted-foreground">
            Add title, highlight word, video URL, label, and thumbnail for the homepage block.
          </p>
        </div>
      </div>

      <VideoSectionForm />
    </div>
  );
}
