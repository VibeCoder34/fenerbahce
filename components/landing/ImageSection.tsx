"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Image from "next/image"
import { useRef } from "react"

export default function ImageSection() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0])

  return (
    <section
      ref={ref}
      className="relative h-screen w-full overflow-hidden bg-[#0a0e27]"
    >
      <motion.div
        style={{ opacity }}
        className="absolute inset-0"
      >
        <Image
          src="/images/img2.jpg"
          alt="Essential Lifestyle"
          fill
          className="object-cover opacity-50"
          quality={90}
        />
        {/* Dark Navy overlay */}
        <div className="absolute inset-0 bg-[#0a0e27]/70" />
      </motion.div>
    </section>
  )
}

