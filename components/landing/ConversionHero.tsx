"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function ConversionHero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#0A1A2F] flex items-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/img1.png"
          alt="Fenerbahçe Essential Sweatshirt"
          fill
          className="object-cover opacity-30"
          priority
          quality={90}
        />
        {/* Dark overlay for better text contrast */}
        <div className="absolute inset-0 bg-[#0A1A2F]/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left space-y-8"
          >
            {/* Slogan Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block"
            >
              <span className="inline-block px-4 py-2 bg-[#FACC15] text-[#0A1A2F] text-sm font-bold tracking-wide">
                #hepinizeyeteriz
              </span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
              Fenerbahçe
              <br />
              <span className="text-[#FACC15]">Ruhunu</span>
              <br />
              Giymek
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-light max-w-xl mx-auto lg:mx-0">
              Binlerce Fenerbahçeli'nin tercih ettiği premium sweatshirt. 
              Sadece bir kıyafet değil, bir duruş.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Link href="/product">
                <Button
                  size="lg"
                  className="bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none px-8 py-6 text-base sm:text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 group"
                >
                  Ürünü İncele
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link href="/product">
                <Button
                  size="lg"
                  className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-[#0A1A2F] rounded-none px-8 py-6 text-base sm:text-lg font-semibold transition-all duration-300 shadow-lg"
                >
                  Hemen Satın Al
                </Button>
              </Link>
            </div>

            {/* Price Teaser */}
            <div className="pt-4">
              <p className="text-white/80 text-sm sm:text-base">
                Sadece <span className="text-[#FACC15] font-bold text-lg">₺899</span>
              </p>
            </div>
          </motion.div>

          {/* Right: Product Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="relative aspect-[3/4] w-full max-w-md mx-auto">
              <Image
                src="/images/img1.png"
                alt="Essential Oversize Sweatshirt - Lacivert"
                fill
                className="object-cover"
                priority
                quality={90}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

