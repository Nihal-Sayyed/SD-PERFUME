"use client"

import { Card } from "@/components/ui/card"
import { Award, Heart, Sparkles } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export default function BrandStory() {
  const { t } = useLanguage()
  const { ref, isVisible } = useScrollAnimation()

  const values = [
    {
      icon: Sparkles,
      titleKey: "authenticityTitle",
      textKey: "authenticityText",
    },
    {
      icon: Award,
      titleKey: "qualityTitle",
      textKey: "qualityText",
    },
    {
      icon: Heart,
      titleKey: "heritageTitle",
      textKey: "heritageText",
    },
  ]

  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-4">
        <div ref={ref} className="max-w-4xl mx-auto">
          {/* Story Section */}
          <div
            className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#D4AF37] mb-4">{t("ourStory")}</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-8" />
            <h3 className="text-2xl md:text-3xl font-serif text-[#E8D5B7] mb-6">{t("brandStoryTitle")}</h3>
            <p className="text-lg text-[#C4A57B] leading-relaxed">{t("brandStoryText")}</p>
          </div>

          {/* Values Grid */}
          <div
            className={`mb-12 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
          >
            <h3 className="text-3xl font-serif font-bold text-[#D4AF37] text-center mb-10">{t("ourValues")}</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon
                return (
                  <Card
                    key={value.titleKey}
                    className={`bg-[#2a1810] border-[#8B6914]/30 p-8 text-center hover:border-[#D4AF37] transition-all duration-500 hover:shadow-xl hover:shadow-[#D4AF37]/10 hover:-translate-y-2`}
                    style={{ transitionDelay: `${index * 100 + 400}ms` }}
                  >
                    <div className="flex justify-center mb-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-[#D4AF37] to-[#8B6914] rounded-full flex items-center justify-center">
                        <Icon className="w-8 h-8 text-[#1a0f0a]" />
                      </div>
                    </div>
                    <h4 className="text-xl font-serif font-bold text-[#D4AF37] mb-3">{t(value.titleKey as any)}</h4>
                    <p className="text-[#C4A57B]">{t(value.textKey as any)}</p>
                  </Card>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
