import FooterForm from "@/components/footer/FooterForm"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import type { FooterType } from "@/types/footer"

async function createFooter(dataStr: string) {
  "use server"
  const data: FooterType = JSON.parse(dataStr)
  await fetch("/api/footer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
  revalidatePath("/admin/footer")
  redirect("/admin/footer")
}

export default function CreateFooter() {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Create Footer</h1>
      <FooterForm action={createFooter} />
    </div>
  )
}
