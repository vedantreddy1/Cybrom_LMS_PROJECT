// app/admin/categories-carousel/page.tsx
import { connectDB } from "../../../lib/db";
import CategoriesCarousel from "./CategoriesCarousel";
import Category from "../../../models/Category";
export default async function CategoriesCarouselPage() {
  await connectDB();

  const categories = await Category.find({ type: "carousel" }).lean();

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Categories Carousel</h1>
      <CategoriesCarousel categories={JSON.parse(JSON.stringify(categories))} />
    </div>
  );
}
