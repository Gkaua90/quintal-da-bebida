"use client";

import { useState } from "react";
import { Button } from "@/components/Button";
import { QuantitySelector } from "@/components/QuantitySelector";
import { useCart } from "@/context/cart-context";
import type { Product } from "@/lib/data";
import { formatCurrency } from "@/lib/data";

export function ProductDetailClient({ product }: { product: Product }) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);

  return (
    <>
      <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-[26px] border border-[#e7dacc] bg-white">
            <img src={product.gallery[0]} alt={product.name} className="h-[460px] w-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {product.gallery.map((image, index) => (
              <div key={`${product.id}-${index}`} className="overflow-hidden rounded-[18px] border border-[#e7dacc] bg-white">
                <img src={image} alt={`${product.name} ${index + 1}`} className="h-28 w-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-[#e7dacc] bg-[#fffdfb] p-5 sm:p-6">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#7b5a45]">{product.category}</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[#171413] sm:text-4xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center justify-between gap-4 border-y border-[#f0e5dd] py-4">
            <p className="text-3xl font-semibold text-[#171413]">{formatCurrency(product.price)}</p>
            <span className="rounded-full bg-[#efe5dc] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#3a2e29]">
              {product.stock > 0 ? `Disponível • ${product.stock} und.` : "Esgotado"}
            </span>
          </div>

          <p className="mt-5 text-base leading-7 text-[#5f514a]">{product.description}</p>

          <div className="mt-6 flex items-center gap-3">
            <QuantitySelector value={quantity} onChange={setQuantity} max={product.stock} />
            <Button
              onClick={() => addItem(product)}
              className="flex-1"
            >
              Adicionar ao carrinho
            </Button>
          </div>

          <div className="mt-8 space-y-4 border-t border-[#f0e5dd] pt-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#7b5a45]">Origem</p>
              <p className="mt-1 text-sm text-[#201d1b]">{product.origin}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#7b5a45]">Produtor</p>
              <p className="mt-1 text-sm text-[#201d1b]">{product.producer}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[28px] border border-[#e7dacc] bg-[#fffdfb] p-6">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] text-[#171413]">
            A história por trás do rótulo
          </h2>
          <p className="mt-4 text-base leading-7 text-[#5f514a]">{product.story}</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-[22px] border border-[#e7dacc] bg-white p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7b5a45]">Características</p>
            <ul className="mt-3 space-y-2 text-sm text-[#2f2925]">
              {product.characteristics.map((item) => <li key={item}>• {item}</li>)}
            </ul>
          </div>

          <div className="rounded-[22px] border border-[#e7dacc] bg-white p-5">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7b5a45]">Estilo</p>
            <p className="mt-3 text-sm text-[#2f2925]">{product.style}</p>
          </div>

          <div className="rounded-[22px] border border-[#e7dacc] bg-white p-5 sm:col-span-2">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7b5a45]">Notas de sabor</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.flavorNotes.map((note) => (
                <span key={note} className="rounded-full bg-[#f4eee9] px-3 py-1.5 text-xs text-[#3d322d]">
                  {note}
                </span>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
