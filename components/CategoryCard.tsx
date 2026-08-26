import Link from "next/link";
import type { Category } from "@/lib/data";

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/bebidas?categoria=${category.slug}`}
      className="group block overflow-hidden rounded-[22px] border border-[#e5d9cd] bg-white transition hover:-translate-y-0.5 hover:border-[#d6c0a3]"
    >
      <div className="relative h-44 overflow-hidden sm:h-52">
        <img
          src={category.image}
          alt={category.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="p-4">
        <p className="text-lg font-medium text-[#171413]">{category.name}</p>
        <p className="mt-2 text-sm leading-5 text-[#5f514a]">{category.description}</p>
      </div>
    </Link>
  );
}
