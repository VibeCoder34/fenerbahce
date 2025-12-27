"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight, ShoppingBag } from "lucide-react"

export default function FinalCTASection() {
  return (
    <section className="bg-[#FACC15] py-16 sm:py-20 lg:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#0A1A2F] leading-tight">
            Hemen Başla
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-[#0A1A2F]/80 max-w-2xl mx-auto">
            Binlerce Fenerbahçeli'nin tercih ettiği premium sweatshirt'ü 
            kaçırma. Sadece <span className="font-bold">₺899</span> ile 
            Fenerbahçe ruhunu giy.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link href="/product">
              <Button
                size="lg"
                className="bg-[#0A1A2F] text-white hover:bg-[#0A1A2F]/90 rounded-none px-10 py-7 text-base sm:text-lg font-bold shadow-xl hover:shadow-2xl transition-all duration-300 group w-full sm:w-auto"
              >
                <ShoppingBag className="mr-2 w-5 h-5" />
                Ürünü İncele
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/product">
              <Button
                size="lg"
                className="bg-transparent border-2 border-[#0A1A2F] text-[#0A1A2F] hover:bg-[#0A1A2F] hover:text-white rounded-none px-10 py-7 text-base sm:text-lg font-bold transition-all duration-300 w-full sm:w-auto shadow-lg"
              >
                Hemen Satın Al
              </Button>
            </Link>
          </div>

          {/* Trust badges */}
          <div className="pt-8 flex flex-wrap justify-center gap-6 text-sm text-[#0A1A2F]/70">
            <span>✓ Ücretsiz Kargo</span>
            <span>✓ 14 Gün İade</span>
            <span>✓ Güvenli Ödeme</span>
            <span>✓ Hızlı Teslimat</span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

