"use client"

import ProductHero from "@/components/product/ProductHero"
import SocialProof from "@/components/product/SocialProof"
import ProductDetails from "@/components/product/ProductDetails"
import LifestyleSection from "@/components/product/LifestyleSection"
import TrustSection from "@/components/product/TrustSection"
import ReviewsSection from "@/components/product/ReviewsSection"
import FinalCTA from "@/components/product/FinalCTA"
import Footer from "@/components/Footer"

export default function ProductPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        {/* 1. Product Hero Section - Main product display with image gallery, size selector, CTAs */}
        <ProductHero />

        {/* 2. Social Proof - Builds urgency and trust */}
        <SocialProof />

        {/* 3. Product Details - Technical specifications and care instructions */}
        <ProductDetails />

        {/* 4. Visual Lifestyle Section - Emotional connection with fan identity */}
        <LifestyleSection />

        {/* 5. Trust & Guarantee Section - Reduces purchase anxiety */}
        <TrustSection />

        {/* 6. Reviews Section - Social proof through customer testimonials */}
        <ReviewsSection />

        {/* 7. Final CTA Section - Last conversion opportunity with emotional copy */}
        <FinalCTA />
      </main>

      <Footer />
    </>
  )
}



