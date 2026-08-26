import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/app/providers";
import { CartShell } from "@/app/cart-shell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"]
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"]
});

export const metadata: Metadata = {
  title: "Quintal da Bebida",
  description:
    "Uma seleção de bebidas com descobertas, histórias e rótulos pensados para a mesa, a feira e o momento certo.",
  metadataBase: new URL("https://quintaldabebida.com.br")
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f5f0ea] text-[#171413]">
        <Providers>
          <CartShell>{children}</CartShell>
        </Providers>
      </body>
    </html>
  );
}
