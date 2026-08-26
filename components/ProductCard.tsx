"use client";

import Link from "next/link";
import { useCart } from "@/context/cart-context";
import type { Product } from "@/lib/data";
import { formatCurrency } from "@/lib/data";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="group overflow-hidden rounded-[22px] border border-[#e9ddd1] bg-[#fffdfb] transition duration-200 hover:-translate-y-1 hover:border-[#d7bea7]">
      <Link href={`/bebidas/${product.slug}`} className="block">
        <div className="relative h-60 overflow-hidden bg-[#efe5dc]">
          <img
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          {product.badge ? (
            <span className="absolute left-3 top-3 rounded-full bg-[#f3ede6]/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#2d2723]">
              {product.badge}
            </span>
          ) : null}
        </div>
      </Link>

      <div className="space-y-4 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#7b5a45]">{product.category}</p>
            <Link href={`/bebidas/${product.slug}`} className="mt-2 block text-xl font-medium text-[#171413]">
              {product.name}
            </Link>
          </div>
          <p className="text-lg font-semibold text-[#171413]">{formatCurrency(product.price)}</p>
        </div>

        <p className="text-sm leading-6 text-[#5f514a]">{product.shortDescription}</p>

        <div className="flex items-center justify-between gap-3 border-t border-[#f0e5dd] pt-3">
          <span className="text-xs uppercase tracking-[0.16em] text-[#4d413d]">
            {product.stock > 0 ? `Em estoque • ${product.stock}` : "Esgotado"}
          </span>
          <button
            type="button"
            onClick={() => addItem(product)}
            className="rounded-full bg-[#1f2d36] px-3 py-2 text-xs font-medium text-[#f7f3ee] transition hover:bg-[#273b45]"
          >
            Adicionar ao carrinho
          </button>
        </div>
      </div>
    </article>
  );
}
