"use client"

import { Button } from "@/components/ui/button"
import { X, Trash2 } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useCart } from "@/contexts/cart-context"

interface CartDrawerProps {
  isOpen: boolean
  onClose: () => void
}

export default function CartDrawer({ isOpen, onClose }: CartDrawerProps) {
  const { t, language } = useLanguage()
  const { cart, removeFromCart, cartTotal } = useCart()

  const handleCheckout = () => {
    if (cart.length === 0) return

    const items = cart.map((item) => `${item.name} x${item.quantity} - $${item.price * item.quantity}`).join("\n")
    const message = `Hello! I'd like to order:\n\n${items}\n\nTotal: $${cartTotal.toFixed(2)}`
    const whatsappUrl = `https://wa.me/8454076716?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm" onClick={onClose} />}

      {/* Drawer */}
      <div
        className={`fixed top-0 ${language === "ar" ? "left-0" : "right-0"} h-full w-full max-w-md bg-[#1a0f0a] border-${language === "ar" ? "r" : "l"} border-[#8B6914]/30 z-50 transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : language === "ar" ? "-translate-x-full" : "translate-x-full"
        } flex flex-col`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#8B6914]/30">
          <h2 className="text-2xl font-serif font-bold text-[#D4AF37]">{t("yourCart")}</h2>
          <Button variant="ghost" size="icon" onClick={onClose} className="text-[#D4AF37] hover:bg-[#2a1810]">
            <X className="h-6 w-6" />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-[#C4A57B] text-lg">{t("emptyCart")}</p>
              <Button onClick={onClose} className="mt-4 bg-[#D4AF37] hover:bg-[#8B6914] text-[#1a0f0a]">
                {t("continueShopping")}
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex gap-4 bg-[#2a1810] p-4 rounded-lg border border-[#8B6914]/30">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="text-[#D4AF37] font-semibold">{item.name}</h3>
                    <p className="text-[#C4A57B] text-sm">
                      ${item.price} x {item.quantity}
                    </p>
                    <p className="text-[#D4AF37] font-bold mt-1">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 hover:text-red-300 hover:bg-red-900/20"
                  >
                    <Trash2 className="h-5 w-5" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="border-t border-[#8B6914]/30 p-6 space-y-4">
            <div className="flex justify-between items-center text-xl">
              <span className="text-[#E8D5B7] font-semibold">{t("total")}:</span>
              <span className="text-[#D4AF37] font-bold">${cartTotal.toFixed(2)}</span>
            </div>
            <Button
              onClick={handleCheckout}
              className="w-full bg-[#D4AF37] hover:bg-[#8B6914] text-[#1a0f0a] text-lg py-6"
            >
              {t("checkout")}
            </Button>
          </div>
        )}
      </div>
    </>
  )
}
