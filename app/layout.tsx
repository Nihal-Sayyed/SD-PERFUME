import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { LanguageProvider } from "@/contexts/language-context"
import { CartProvider } from "@/contexts/cart-context"
import "./globals.css"

const playfair = Playfair_Display({ subsets: ["latin"] })
const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "SD MUSKICIAN - Luxury Middle Eastern Perfumes & Attars",
  description:
    "Discover authentic Middle Eastern perfumes and attars. Experience luxury, tradition, and elegance with SD MUSKICIAN.",
  keywords: "perfume, attar, oudh, musk, Middle Eastern fragrances, luxury perfumes",
  themeColor: "#8B6914",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <LanguageProvider>
          <CartProvider>{children}</CartProvider>
        </LanguageProvider>
        <Analytics />
      </body>
    </html>
  )
}
