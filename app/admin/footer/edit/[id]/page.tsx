import FooterForm from "@/components/footer/FooterForm"
import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import type { FooterType } from "@/types/footer"
import { notFound } from 'next/navigation'
import { apiUrl } from "@/lib/getBaseUrl"

async function getFooter(id: string): Promise<FooterType | null> {
  const res = await fetch(apiUrl(`/api/footer/${id}`), { next: { revalidate: 0 } })
  if (!res.ok) return null
  return await res.json()
}

interface Props {
  params: Promise<{ id: string }>
}

export default async function EditFooter({ params }: Props) {
  const { id } = await params;
  const footer = await getFooter(id)
  if (!footer) {
    notFound()
  }

  async function editFooter(dataStr: string) {
    "use server"
    const data: FooterType = JSON.parse(dataStr)
    await fetch(apiUrl(`/api/footer/${id}`), {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    })
    revalidatePath("/admin/footer")
    redirect("/admin/footer")
  }

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Edit Footer</h1>
      <FooterForm initialData={footer} action={editFooter} />
    </div>
  )
}
