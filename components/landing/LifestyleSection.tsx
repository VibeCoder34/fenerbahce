"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function LifestyleSection() {
  return (
    <section className="relative min-h-[70vh] w-full overflow-hidden bg-[#0A1A2F]">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/img3.PNG"
          alt="Fenerbahçe Lifestyle"
          fill
          className="object-cover opacity-40"
          quality={90}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-[#0A1A2F]/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 min-h-[70vh] flex items-center justify-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Bir Renk Değil,
              <br />
              <span className="text-[#FACC15]">Bir Duruş</span>
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 font-light max-w-2xl mx-auto">
              Fenerbahçe sadece bir takım değil, bir kimlik. 
              Bu sweatshirt ile o kimliği her gün yanında taşı. 
              Birlikte güçlüyüz. Birlikte #hepinizeyeteriz.
            </p>
            <div className="pt-4">
              <Link href="/product">
                <Button
                  size="lg"
                  className="bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none px-8 py-6 text-base sm:text-lg font-bold shadow-lg hover:shadow-xl transition-all duration-300 group"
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

