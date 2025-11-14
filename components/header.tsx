"use client"

import { useState } from "react"
import { ShoppingCart, Menu, X, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useLanguage } from "@/contexts/language-context"
import { useCart } from "@/contexts/cart-context"
import CartDrawer from "./cart-drawer"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { language, toggleLanguage, t } = useLanguage()
  const { cartCount } = useCart()

  const menuItems = [
    { label: t("home"), href: "#home" },
    { label: t("collections"), href: "#collections" },
    { label: t("about"), href: "#about" },
    { label: t("contact"), href: "#contact" },
  ]

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#1a0f0a]/95 backdrop-blur-md border-b border-[#8B6914]/20">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#8B6914] rounded-lg flex items-center justify-center">
                <span className="text-[#1a0f0a] font-bold text-xl">SD</span>
              </div>
              <span className="text-2xl font-serif font-bold text-[#D4AF37]">SD MUSKICIAN</span>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-[#E8D5B7] hover:text-[#D4AF37] transition-colors duration-300 font-medium"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={toggleLanguage}
                className="text-[#E8D5B7] hover:text-[#D4AF37] hover:bg-[#2a1810]"
              >
                <Globe className="h-5 w-5" />
                <span className="sr-only">Toggle language</span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsCartOpen(true)}
                className="text-[#E8D5B7] hover:text-[#D4AF37] hover:bg-[#2a1810] relative"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-[#D4AF37] text-[#1a0f0a] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
                <span className="sr-only">{t("cart")}</span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden text-[#E8D5B7] hover:text-[#D4AF37] hover:bg-[#2a1810]"
              >
                {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                <span className="sr-only">Toggle menu</span>
              </Button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <nav className="md:hidden py-4 border-t border-[#8B6914]/20">
              {menuItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className="block py-3 text-[#E8D5B7] hover:text-[#D4AF37] transition-colors duration-300"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}
