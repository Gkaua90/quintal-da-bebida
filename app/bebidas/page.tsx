import { Button } from "@/components/Button";
import { CategoryCard } from "@/components/CategoryCard";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionTitle } from "@/components/SectionTitle";
import { categories, products } from "@/lib/data";

export default function BeveragesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <SectionTitle
        eyebrow="Bebidas"
        title="Bons rótulos para descobrir com calma"
        description="Uma seleção urbana e curada, pensada para quem quer começar por uma boa história e seguir até a próxima taça."
      />

      <div className="mt-8 flex snap-x gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <div key={category.id} className="min-w-[80%] snap-start md:min-w-0">
            <CategoryCard category={category} />
          </div>
        ))}
      </div>

      <div className="mt-10 flex items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-[#171413]">Todos os rótulos</h2>
        <Button href="/checkout" variant="secondary">Ir para checkout</Button>
      </div>

      <div className="mt-6">
        <ProductGrid products={products} />
      </div>
    </div>
  );
}
