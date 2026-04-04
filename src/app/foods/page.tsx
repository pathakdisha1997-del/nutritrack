import { CategoryCard } from "@/components/foods/CategoryCard";
import { categories } from "@/data";

export default function FoodsPage() {
  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-3xl font-black text-ink">FoodOS</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Browse localized food intelligence with calories, macro and micronutrients, and practical usage tips.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {categories.map((category, index) => (
          <CategoryCard key={category.id} category={category} index={index} />
        ))}
      </section>
    </div>
  );
}
