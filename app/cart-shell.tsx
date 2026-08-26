"use client";

import { useEffect, useState } from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export function CartShell({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [open]);

  return (
    <>
      <Header onOpenCart={() => setOpen(true)} />
      <main className="min-h-screen">{children}</main>
      <Footer />
      <CartDrawer open={open} onClose={() => setOpen(false)} />
    </>
  );
}
