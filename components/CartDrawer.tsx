"use client";

import { useCart } from "@/context/cart-context";
import { formatCurrency } from "@/lib/data";
import { QuantitySelector } from "@/components/QuantitySelector";
import Link from "next/link";

type CartDrawerProps = {
  open: boolean;
  onClose: () => void;
};

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, subtotal, updateQuantity, removeItem } = useCart();

  if (!open) return null;

  const delivery = subtotal > 0 ? 18 : 0;
  const total = subtotal + delivery;

  return (
    <div className="fixed inset-0 z-50 bg-[#171413]/40 backdrop-blur-sm">
      <div className="ml-auto flex h-full w-full max-w-md flex-col bg-[#fffdfb] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#eadfd3] px-5 py-4">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#7b5a45]">Carrinho</p>
            <h3 className="mt-1 text-xl font-semibold text-[#171413]">Sua seleção</h3>
          </div>
          <button type="button" onClick={onClose} className="text-xl text-[#2d2723]">
            ×
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="rounded-[22px] border border-dashed border-[#d9c7b7] bg-[#faf6f3] p-6 text-center">
              <p className="text-base font-medium text-[#171413]">Seu carrinho está vazio.</p>
              <p className="mt-3 text-sm text-[#5f514a]">
                Descubra alguns rótulos e complemente a sua seleção.
              </p>
            </div>
          ) : (
            items.map(({ product, quantity }) => (
              <div key={product.id} className="rounded-[20px] border border-[#eadfd3] bg-[#fff] p-3">
                <div className="flex gap-3">
                  <img src={product.image} alt={product.name} className="h-20 w-20 rounded-[16px] object-cover" />
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#7b5a45]">{product.category}</p>
                        <p className="mt-1 text-base font-medium text-[#171413]">{product.name}</p>
                      </div>
                      <button type="button" onClick={() => removeItem(product.id)} className="text-xs uppercase tracking-[0.18em] text-[#7b5a45]">
                        remover
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <QuantitySelector
                        value={quantity}
                        onChange={(value) => updateQuantity(product.id, value)}
                        max={product.stock}
                      />
                      <p className="text-sm font-medium text-[#171413]">
                        {formatCurrency(product.price * quantity)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="border-t border-[#eadfd3] bg-[#fffdfb] p-5">
          <div className="space-y-2 text-sm text-[#4d413d]">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Entrega</span>
              <span>{formatCurrency(delivery)}</span>
            </div>
            <div className="flex justify-between pt-2 text-base font-semibold text-[#171413]">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
          </div>

          <div className="mt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 rounded-full border border-[#d7c3b3] px-4 py-3 text-sm font-medium text-[#171413]">
              Continuar comprando
            </button>
            <Link href="/checkout" className="flex-1 rounded-full bg-[#1f2d36] px-4 py-3 text-center text-sm font-medium text-[#f7f3ee]" onClick={onClose}>
              Finalizar pedido
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
