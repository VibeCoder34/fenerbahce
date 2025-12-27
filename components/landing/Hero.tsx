"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden bg-[#0a0e27]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/img1.jpg"
          alt="Essential"
          fill
          className="object-cover opacity-40"
          priority
          quality={90}
        />
        {/* Dark Navy Overlay */}
        <div className="absolute inset-0 bg-[#0a0e27]/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center space-y-10 max-w-4xl mx-auto"
        >
          {/* Tagline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight text-white leading-tight">
            Bir renk değil. Bir duruş.
          </h1>

          {/* CTA Button */}
          <div className="pt-4">
            <Link href="/product">
              <Button
                size="lg"
                variant="outline"
                className="bg-transparent border border-white/30 text-white hover:border-[#facc15] hover:text-[#facc15] rounded-none px-10 py-5 text-sm sm:text-base font-light tracking-wide transition-all duration-300"
              >
                Ürünü İncele
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

