"use client"

import { motion } from "framer-motion"

export default function Story() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-32 bg-[#0a0e27]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-3xl mx-auto text-center"
      >
        <p className="text-2xl sm:text-3xl md:text-4xl font-light text-white/90 leading-relaxed tracking-wide">
          <span className="border-b border-[#facc15]/30">Renklerden fazlası.</span>
        </p>
      </motion.div>
    </section>
  )
}

