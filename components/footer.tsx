"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Instagram, Music2, MessageCircle } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function Footer() {
  const { t } = useLanguage()

  const quickLinks = [
    { label: t("home"), href: "#home" },
    { label: t("collections"), href: "#collections" },
    { label: t("about"), href: "#about" },
    { label: t("contact"), href: "#contact" },
  ]

  return (
    <footer id="contact" className="bg-[#0f0a07] border-t border-[#8B6914]/20 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#D4AF37] to-[#8B6914] rounded-lg flex items-center justify-center">
                <span className="text-[#1a0f0a] font-bold text-xl">SD</span>
              </div>
              <span className="text-2xl font-serif font-bold text-[#D4AF37]">SD MUSKICIAN</span>
            </div>
            <p className="text-[#C4A57B] mb-6">{t("footerTagline")}</p>

            {/* Social Links */}
            <div>
              <h3 className="text-[#D4AF37] font-semibold mb-4">{t("followUs")}</h3>
              <div className="flex gap-4">
                <Button
                  size="icon"
                  variant="outline"
                  className="border-[#8B6914] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1a0f0a] bg-transparent"
                  asChild
                >
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
                    <Instagram className="h-5 w-5" />
                    <span className="sr-only">Instagram</span>
                  </a>
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="border-[#8B6914] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1a0f0a] bg-transparent"
                  asChild
                >
                  <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer">
                    <Music2 className="h-5 w-5" />
                    <span className="sr-only">TikTok</span>
                  </a>
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  className="border-[#8B6914] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1a0f0a] bg-transparent"
                  asChild
                >
                  <a href="https://snapchat.com" target="_blank" rel="noopener noreferrer">
                    <MessageCircle className="h-5 w-5" />
                    <span className="sr-only">Snapchat</span>
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#D4AF37] font-semibold mb-4">{t("quickLinks")}</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-[#C4A57B] hover:text-[#D4AF37] transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-[#D4AF37] font-semibold mb-4">{t("newsletter")}</h3>
            <p className="text-[#C4A57B] text-sm mb-4">{t("newsletterText")}</p>
            <div className="flex gap-2">
              <Input
                type="email"
                placeholder={t("emailPlaceholder")}
                className="bg-[#2a1810] border-[#8B6914] text-[#E8D5B7] placeholder:text-[#8B6914]"
              />
              <Button className="bg-[#D4AF37] hover:bg-[#8B6914] text-[#1a0f0a]">{t("subscribe")}</Button>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-[#8B6914]/20 text-center text-[#8B6914]">
          <p>© 2025 SD MUSKICIAN. {t("allRightsReserved")}.</p>
        </div>
      </div>
    </footer>
  )
}
