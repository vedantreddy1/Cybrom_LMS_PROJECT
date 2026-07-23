export const getNews = async () => {
  const res = await fetch("/api/homepage/news", { cache: "no-store" });
  if (!res.ok) throw new Error("Failed to fetch news");
  return res.json();
};

export const createNews = async (data: { image: string; url: string }) => {
  const res = await fetch("/api/homepage/news", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create news");
  return res.json();
};

export const updateNews = async (id: string, data: { image: string; url: string }) => {
  const res = await fetch(`/api/homepage/news/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to update news");
  return res.json();
};

export const deleteNews = async (id: string) => {
  const res = await fetch(`/api/homepage/news/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Failed to delete news");
  return res.json();
};
