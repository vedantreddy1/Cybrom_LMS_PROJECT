"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Layers } from "lucide-react";
import { toast } from "sonner";
import OrbitContentForm, {
  type OrbitFormPayload,
} from "@/components/admin/orbit/OrbitContentForm";
import { Button } from "@/components/ui/button";

export default function OrbitCreatePage() {
  const router = useRouter();

  const handleSubmit = async (data: OrbitFormPayload) => {
    try {
      const res = await fetch("/api/orbit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) {
        toast.error("Could not create orbit section");
        return;
      }
      toast.success("Orbit section published");
      router.push("/admin/orbit");
    } catch {
      toast.error("Network error — try again");
    }
  };

  return (
    <div className="relative min-h-[calc(100dvh-6rem)]">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-primary/[0.07] via-primary/[0.02] to-transparent dark:from-primary/10 dark:via-primary/5"
        aria-hidden
      />
      <div className="relative mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
        <nav aria-label="Breadcrumb" className="mb-8">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="-ml-3 gap-2 text-muted-foreground hover:text-foreground"
            asChild
          >
            <Link href="/admin/orbit">
              <ArrowLeft className="size-4 shrink-0" />
              <span>All orbit sections</span>
            </Link>
          </Button>
        </nav>

        <header className="mb-10 space-y-5 sm:mb-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-border/80 bg-background/80 px-3 py-1 text-xs font-medium text-muted-foreground shadow-sm backdrop-blur-sm dark:bg-card/60">
              <Layers className="size-3.5 text-primary" aria-hidden />
              New homepage block
            </span>
          </div>
          <div className="space-y-3">
            <h1 className="text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Create orbit section
            </h1>
            <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
              Set the headline visitors see above the orbit animation, optionally emphasize one phrase,
              then add portrait cards. Tall images (around 600×800px) look best in the gallery.
            </p>
          </div>
        </header>

        <OrbitContentForm mode="create" onSubmit={handleSubmit} />
      </div>
    </div>
  );
}
