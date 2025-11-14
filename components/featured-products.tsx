"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { ShoppingCart, Star } from "lucide-react"
import { useLanguage } from "@/contexts/language-context"
import { useCart } from "@/contexts/cart-context"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const products = [
  {
    id: "1",
    nameKey: "royalOudh",
    descKey: "royalOudhDesc",
    price: 299,
    image: "/luxury-oudh-perfume-bottle-gold.jpg",
    rating: 4.9,
    reviews: 127,
    category: "oudh",
  },
  {
    id: "2",
    nameKey: "amberMusk",
    descKey: "amberMuskDesc",
    price: 199,
    image: "/amber-musk-perfume-bottle-elegant.jpg",
    rating: 4.8,
    reviews: 98,
    category: "perfumes",
  },
  {
    id: "3",
    nameKey: "roseAttar",
    descKey: "roseAttarDesc",
    price: 149,
    image: "/rose-attar-bottle-traditional.jpg",
    rating: 4.7,
    reviews: 156,
    category: "attars",
  },
  {
    id: "4",
    nameKey: "sandalwood",
    descKey: "sandalwoodDesc",
    price: 179,
    image: "/sandalwood-perfume-bottle-luxury.jpg",
    rating: 4.9,
    reviews: 89,
    category: "attars",
  },
  {
    id: "5",
    nameKey: "jasmineMusk",
    descKey: "jasmineMuskcDesc",
    price: 169,
    image: "/placeholder-fe7ra.png",
    rating: 4.8,
    reviews: 112,
    category: "perfumes",
  },
  {
    id: "6",
    nameKey: "desertNights",
    descKey: "desertNightsDesc",
    price: 249,
    image: "/arabian-perfume-bottle-luxury.jpg",
    rating: 5.0,
    reviews: 203,
    category: "perfumes",
  },
]

const categories = ["allProducts", "perfumes", "attars", "oudh"]

export default function FeaturedProducts() {
  const [selectedCategory, setSelectedCategory] = useState("allProducts")
  const { t } = useLanguage()
  const { addToCart } = useCart()
  const { ref, isVisible } = useScrollAnimation()

  const filteredProducts = products.filter((product) =>
    selectedCategory === "allProducts" ? true : product.category === selectedCategory,
  )

  const handleBuyNow = (product: (typeof products)[0]) => {
    const message = `Hello! I'd like to order ${t(product.nameKey as any)} - $${product.price}`
    const whatsappUrl = `https://wa.me/8454076716?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <section id="collections" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div
          ref={ref}
          className={`text-center mb-16 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-[#D4AF37] mb-4">{t("featuredTitle")}</h2>
          <p className="text-lg text-[#C4A57B] max-w-2xl mx-auto">{t("featuredSubtitle")}</p>
        </div>

        {/* Category Filter */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-1000 delay-200 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setSelectedCategory(category)}
              variant={selectedCategory === category ? "default" : "outline"}
              className={`${
                selectedCategory === category
                  ? "bg-[#D4AF37] text-[#1a0f0a] hover:bg-[#8B6914]"
                  : "border-[#8B6914] text-[#D4AF37] hover:bg-[#8B6914]/20"
              } transition-all duration-300`}
            >
              {t(category as any)}
            </Button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product, index) => (
            <Card
              key={product.id}
              className={`bg-[#2a1810] border-[#8B6914]/30 overflow-hidden group hover:border-[#D4AF37] transition-all duration-500 hover:shadow-2xl hover:shadow-[#D4AF37]/20 hover:-translate-y-2 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100 + 400}ms` }}
            >
              {/* Image */}
              <div className="relative h-80 overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={t(product.nameKey as any)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a0f0a] via-transparent to-transparent opacity-60" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-serif font-bold text-[#D4AF37] mb-2">{t(product.nameKey as any)}</h3>
                <p className="text-[#C4A57B] mb-4">{t(product.descKey as any)}</p>

                {/* Rating */}
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < Math.floor(product.rating) ? "fill-[#D4AF37] text-[#D4AF37]" : "text-[#8B6914]"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-[#C4A57B]">
                    {product.rating} ({product.reviews} {t("reviews")})
                  </span>
                </div>

                {/* Price */}
                <div className="text-3xl font-bold text-[#D4AF37] mb-6">${product.price}</div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    onClick={() =>
                      addToCart({
                        id: product.id,
                        name: t(product.nameKey as any),
                        price: product.price,
                        image: product.image,
                      })
                    }
                    className="flex-1 bg-[#2a1810] border border-[#8B6914] text-[#D4AF37] hover:bg-[#8B6914]/20"
                  >
                    <ShoppingCart className="w-4 h-4 mr-2" />
                    {t("addToCart")}
                  </Button>
                  <Button
                    onClick={() => handleBuyNow(product)}
                    className="flex-1 bg-[#D4AF37] hover:bg-[#8B6914] text-[#1a0f0a]"
                  >
                    {t("buyNow")}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
