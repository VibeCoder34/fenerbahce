"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function ProductTeaser() {
  return (
    <section className="bg-gray-50 py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] w-full max-w-lg mx-auto bg-white shadow-xl">
              <Image
                src="/images/img2.png"
                alt="Essential Oversize Sweatshirt"
                fill
                className="object-cover"
                quality={90}
              />
            </div>
          </motion.div>

          {/* Right: Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-center lg:text-left"
          >
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1A2F] mb-4">
                Essential Oversize Sweatshirt
              </h2>
              <p className="text-lg sm:text-xl text-[#0A1A2F]/70 mb-2">
                #hepinizeyeteriz
              </p>
              <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto lg:mx-0">
                Premium kalitede, rahat kesimli oversize sweatshirt. 
                Fenerbahçe ruhunu her an yanında taşı.
              </p>
            </div>

            {/* Price */}
            <div className="flex items-baseline justify-center lg:justify-start gap-2 pt-2">
              <span className="text-4xl sm:text-5xl font-bold text-[#0A1A2F]">₺899</span>
            </div>

            {/* Features */}
            <ul className="space-y-2 text-left max-w-md mx-auto lg:mx-0 pt-4">
              <li className="flex items-center gap-2 text-gray-700">
                <span className="text-[#FACC15] font-bold">✓</span>
                %100 Pamuk, Premium Kalite
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <span className="text-[#FACC15] font-bold">✓</span>
                Oversize Kesim, Rahat Giyim
              </li>
              <li className="flex items-center gap-2 text-gray-700">
                <span className="text-[#FACC15] font-bold">✓</span>
                Lacivert Renk Seçeneği
              </li>
            </ul>

            {/* CTA */}
            <div className="pt-6">
              <Link href="/product">
                <Button
                  size="lg"
                  className="bg-[#0A1A2F] text-white hover:bg-[#0A1A2F]/90 rounded-none px-8 py-6 text-base sm:text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 group w-full sm:w-auto"
                >
                  Ürünü İncele
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

