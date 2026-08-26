"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "@/context/cart-context";
import { Button } from "@/components/Button";

const navItems = [
  { label: "Início", href: "/" },
  { label: "Bebidas", href: "/bebidas" },
  { label: "Histórias", href: "/historias" },
  { label: "Sobre nós", href: "/#sobre" },
  { label: "Contato", href: "/#contato" }
];

type HeaderProps = {
  onOpenCart: () => void;
};

export function Header({ onOpenCart }: HeaderProps) {
  const { count } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#e9ddd1] bg-[#f7f3ee]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Abrir menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#e5d9cd] bg-white text-[#241f1b] lg:hidden"
            onClick={() => setMobileOpen((value) => !value)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
            </svg>
          </button>

          <Link href="/" className="flex items-center gap-3">
            <img
              src="/img/logo.jpeg"
              alt="Quintal da Bebida"
              className="h-10 w-10 rounded-full object-cover ring-1 ring-[#e7dacc]"
            />
            <span className="text-base font-semibold tracking-[0.18em] text-[#171413] uppercase">
              Quintal da Bebida
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-[#4f433e] transition hover:text-[#171413]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button href="/checkout" variant="ghost" className="hidden sm:inline-flex">
            Finalizar pedido
          </Button>
          <button
            type="button"
            aria-label="Abrir carrinho"
            className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#e5d9cd] bg-white text-[#241f1b] transition hover:border-[#d7bea7]"
            onClick={onOpenCart}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M3 4h2l1.6 9.3a2 2 0 0 0 2 1.7h8.7a2 2 0 0 0 2-1.6L20 7H7" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="10" cy="18.5" r="1.2" />
              <circle cx="17" cy="18.5" r="1.2" />
            </svg>
            {count > 0 ? (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#7b5a45] px-1 text-[10px] font-semibold text-white">
                {count}
              </span>
            ) : null}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-[#e9ddd1] bg-[#f9f6f3] lg:hidden">
          <nav className="flex max-w-7xl flex-col gap-3 px-4 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="py-2 text-sm text-[#4f433e]"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
