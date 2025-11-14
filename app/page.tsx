import Header from "@/components/header"
import Hero from "@/components/hero"
import FeaturedProducts from "@/components/featured-products"
import BrandStory from "@/components/brand-story"
import Testimonials from "@/components/testimonials"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-[#1a0f0a] via-[#2a1810] to-[#1a0f0a]">
      <Header />
      <Hero />
      <FeaturedProducts />
      <BrandStory />
      <Testimonials />
      <Footer />
    </main>
  )
}
