"use client";

import { useCart } from "@/context/cart-context";
import { formatCurrency } from "@/lib/data";

export function CheckoutForm() {
  const { items, subtotal } = useCart();
  const delivery = subtotal > 0 ? 18 : 0;
  const total = subtotal + delivery;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#7b5a45]">Checkout</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-[#171413]">
          Finalize seu pedido
        </h1>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <form className="space-y-5 rounded-[28px] border border-[#e7dacc] bg-[#fffdfb] p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-[#2d2723]">
              Nome
              <input className="mt-2 w-full rounded-xl border border-[#e4d4c7] bg-white px-3 py-3 outline-none" placeholder="Seu nome" aria-label="Nome" />
            </label>
            <label className="block text-sm text-[#2d2723]">
              WhatsApp
              <input className="mt-2 w-full rounded-xl border border-[#e4d4c7] bg-white px-3 py-3 outline-none" placeholder="(11) 99999-9999" aria-label="WhatsApp" />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm text-[#2d2723] sm:col-span-2">
              E-mail
              <input className="mt-2 w-full rounded-xl border border-[#e4d4c7] bg-white px-3 py-3 outline-none" placeholder="seu@email.com" type="email" aria-label="E-mail" />
            </label>
            <label className="block text-sm text-[#2d2723] sm:col-span-2">
              Endereço
              <input className="mt-2 w-full rounded-xl border border-[#e4d4c7] bg-white px-3 py-3 outline-none" placeholder="Rua das Flores" aria-label="Endereço" />
            </label>
            <label className="block text-sm text-[#2d2723]">
              Número
              <input className="mt-2 w-full rounded-xl border border-[#e4d4c7] bg-white px-3 py-3 outline-none" placeholder="345" aria-label="Número" />
            </label>
            <label className="block text-sm text-[#2d2723]">
              Complemento
              <input className="mt-2 w-full rounded-xl border border-[#e4d4c7] bg-white px-3 py-3 outline-none" placeholder="Apartamento" aria-label="Complemento" />
            </label>
            <label className="block text-sm text-[#2d2723]">
              Bairro
              <input className="mt-2 w-full rounded-xl border border-[#e4d4c7] bg-white px-3 py-3 outline-none" placeholder="Pinheiros" aria-label="Bairro" />
            </label>
            <label className="block text-sm text-[#2d2723]">
              Cidade
              <input className="mt-2 w-full rounded-xl border border-[#e4d4c7] bg-white px-3 py-3 outline-none" placeholder="São Paulo" aria-label="Cidade" />
            </label>
            <label className="block text-sm text-[#2d2723] sm:col-span-2">
              CEP
              <input className="mt-2 w-full rounded-xl border border-[#e4d4c7] bg-white px-3 py-3 outline-none" placeholder="01000-000" aria-label="CEP" />
            </label>
          </div>

          <button type="submit" className="mt-4 w-full rounded-full bg-[#1f2d36] px-5 py-3 text-sm font-medium text-[#f7f3ee]">
            Continuar para pagamento
          </button>
        </form>

        <aside className="rounded-[28px] border border-[#e7dacc] bg-[#fffdfb] p-5 sm:p-6">
          <h2 className="text-xl font-semibold text-[#171413]">Resumo do pedido</h2>

          <div className="mt-5 space-y-4">
            {items.length === 0 ? (
              <p className="text-sm text-[#5f514a]">Seu carrinho está vazio.</p>
            ) : (
              items.map(({ product, quantity }) => (
                <div key={product.id} className="flex items-center justify-between gap-3 border-b border-[#f0e5dd] pb-3">
                  <div>
                    <p className="text-sm font-medium text-[#171413]">{product.name}</p>
                    <p className="text-xs uppercase tracking-[0.18em] text-[#7b5a45]">Qtd. {quantity}</p>
                  </div>
                  <p className="text-sm text-[#171413]">{formatCurrency(product.price * quantity)}</p>
                </div>
              ))
            )}
          </div>

          <div className="mt-5 space-y-2 border-t border-[#f0e5dd] pt-4 text-sm text-[#4d413d]">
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
        </aside>
      </div>
    </div>
  );
}
