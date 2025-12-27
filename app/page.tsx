import ConversionHero from "@/components/landing/ConversionHero"
import TrustStrip from "@/components/landing/TrustStrip"
import ProductTeaser from "@/components/landing/ProductTeaser"
import SocialProofSection from "@/components/landing/SocialProofSection"
import LifestyleSection from "@/components/landing/LifestyleSection"
import FinalCTASection from "@/components/landing/FinalCTASection"
import Footer from "@/components/Footer"

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      {/* 1. Hero Section - Full-width hero with strong CTA */}
      <ConversionHero />
      
      {/* 2. Trust Signal Strip - Builds immediate trust */}
      <TrustStrip />
      
      {/* 3. Product Teaser - Preview card with price and CTA */}
      <ProductTeaser />
      
      {/* 4. Social Proof - Stats and testimonials */}
      <SocialProofSection />
      
      {/* 5. Lifestyle/Identity - Emotional connection */}
      <LifestyleSection />
      
      {/* 6. Final CTA - Last conversion opportunity */}
      <FinalCTASection />
      
      <Footer />
    </main>
  )
}
