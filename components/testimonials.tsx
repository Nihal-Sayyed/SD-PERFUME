"use client"

import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const testimonials = [
  {
    name: "Ahmed Al-Rashid",
    nameAr: "أحمد الراشد",
    text: "The Royal Oudh is absolutely magnificent. The quality is exceptional and the scent lasts all day. Truly premium!",
    textAr: "العود الملكي رائع حقًا. الجودة استثنائية والرائحة تدوم طوال اليوم. فخامة حقيقية!",
    rating: 5,
    image: "/middle-eastern-man-portrait.png",
  },
  {
    name: "Fatima Hassan",
    nameAr: "فاطمة حسن",
    text: "I have been searching for authentic attars for years. SD MUSKICIAN exceeded all my expectations. Beautiful packaging too!",
    textAr: "كنت أبحث عن العطور الأصيلة لسنوات. أس دي مسكيشن تجاوز كل توقعاتي. التغليف جميل أيضًا!",
    rating: 5,
    image: "/middle-eastern-woman-portrait.png",
  },
  {
    name: "Omar Khalid",
    nameAr: "عمر خالد",
    text: "The Amber Musk is my signature scent now. Everyone asks me what fragrance I am wearing. Highly recommended!",
    textAr: "عنبر المسك أصبح عطري المميز الآن. الجميع يسألني عن العطر الذي أستخدمه. أوصي به بشدة!",
    rating: 5,
    image: "/professional-arab-man.png",
  },
]

export default function Testimonials() {
  const { language, t } = useLanguage()
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#D4AF37] mb-4">{t("testimonialsTitle")}</h2>
          <p className="text-lg text-[#C4A57B]">{t("testimonialsSubtitle")}</p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className={`bg-[#2a1810] border-[#8B6914]/30 p-8 hover:border-[#D4AF37] transition-all duration-500 hover:shadow-xl hover:shadow-[#D4AF37]/10 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100 + 200}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>

              {/* Text */}
              <p className="text-[#E8D5B7] mb-6 leading-relaxed">
                {language === "ar" ? testimonial.textAr : testimonial.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image || "/placeholder.svg"}
                  alt={language === "ar" ? testimonial.nameAr : testimonial.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-semibold text-[#D4AF37]">
                    {language === "ar" ? testimonial.nameAr : testimonial.name}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
