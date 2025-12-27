"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function FinalCTA() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-[#0a0e27]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="text-center space-y-10 max-w-2xl mx-auto"
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-light text-white/90 tracking-tight">
          Sessiz ama belli.
        </h2>

        <div className="pt-4">
          <Link href="/product">
            <Button
              size="lg"
              className="bg-transparent border border-white/30 text-white hover:border-[#facc15] hover:text-[#facc15] rounded-none px-10 py-5 text-sm sm:text-base font-light tracking-wide transition-all duration-300"
            >
              Ürünü İncele
            </Button>
          </Link>
        </div>
      </motion.div>
    </section>
  )
}

