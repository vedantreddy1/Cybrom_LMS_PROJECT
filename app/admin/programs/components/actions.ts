// app/admin/programs/components/actions.ts
export async function fetchPrograms() {
const res = await fetch("/api/programs", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch programs");
  return res.json();
}

export async function deleteProgram(slug: string) {

  const res = await fetch(`/api/programs/${slug}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete program");
  return res.json();
}

