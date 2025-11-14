"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Sparkles } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"

export default function Hero() {
  const { t } = useLanguage()

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l30 30-30 30L0 30z' fill='%23D4AF37' fillOpacity='0.3'/%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Decorative Element */}
          <div className="flex justify-center mb-6 animate-float">
            <Sparkles className="w-12 h-12 text-[#D4AF37]" />
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold text-[#D4AF37] mb-6 animate-fade-in-up text-balance">
            {t("heroTitle")}
          </h1>

          {/* Subtitle */}
          <p className="text-2xl md:text-3xl text-[#E8D5B7] mb-4 animate-fade-in-up animation-delay-200 font-serif">
            {t("heroSubtitle")}
          </p>

          {/* Description */}
          <p className="text-lg md:text-xl text-[#C4A57B] mb-10 max-w-2xl mx-auto animate-fade-in-up animation-delay-400 text-pretty">
            {t("heroDescription")}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up animation-delay-600">
            <Button
              size="lg"
              className="bg-[#D4AF37] hover:bg-[#8B6914] text-[#1a0f0a] font-semibold text-lg px-8 py-6 group"
              asChild
            >
              <a href="#collections">
                {t("shopNow")}
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#1a0f0a] font-semibold text-lg px-8 py-6 bg-transparent"
              asChild
            >
              <a href="#about">{t("exploreCollections")}</a>
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="#2a1810"
            fillOpacity="0.5"
          />
        </svg>
      </div>
    </section>
  )
}
