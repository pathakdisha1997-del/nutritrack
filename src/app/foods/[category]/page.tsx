import { notFound } from "next/navigation";

import { CategoryFoodsClient } from "@/components/foods/CategoryFoodsClient";
import { categories, foodByCategory } from "@/data";
import type { FoodCategorySlug } from "@/types/food";

export default async function CategoryFoodsPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: rawCategory } = await params;
  const category = rawCategory as FoodCategorySlug;
  const categoryMeta = categories.find((entry) => entry.id === category);

  if (!categoryMeta || !foodByCategory[category]) {
    notFound();
  }

  return <CategoryFoodsClient category={categoryMeta} foods={foodByCategory[category]} />;
}
