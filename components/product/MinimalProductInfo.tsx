"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

type ColorVariant = "white" | "navy"

interface MinimalProductInfoProps {
  selectedColor: ColorVariant
  onColorChange: (color: ColorVariant) => void
}

export default function MinimalProductInfo({ selectedColor, onColorChange }: MinimalProductInfoProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)

  const sizes = ["S", "M", "L", "XL"]

  const colorVariants = [
    { name: "Beyaz", value: "white" as ColorVariant, color: "#FFFFFF" },
    { name: "Lacivert", value: "navy" as ColorVariant, color: "#0A1A2F" },
  ]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 h-screen flex flex-col justify-center px-6 lg:px-12 bg-[#0a0e27] text-white"
    >
      <div className="max-w-md space-y-8">
        {/* Product Name */}
        <div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-light tracking-tight mb-3">
            Essential
          </h1>
          <p className="text-xl md:text-2xl font-light text-white/70">
            Oversize Sweatshirt
          </p>
        </div>

        {/* Price */}
        <p className="text-2xl md:text-3xl font-light">
          ₺899
        </p>

        {/* Description */}
        <p className="text-base md:text-lg text-white/80 leading-relaxed font-light">
          Premium cotton sweatshirt with minimal design. Oversize fit, unisex.
          Made in Turkey with ethical manufacturing standards.
        </p>

        {/* Color Selector */}
        <div>
          <label className="text-sm font-light text-white/70 mb-3 block">Renk</label>
          <div className="flex gap-3">
            {colorVariants.map((variant) => (
              <button
                key={variant.value}
                onClick={() => onColorChange(variant.value)}
                className={`flex items-center gap-2 py-2.5 px-5 border text-sm font-light transition-all ${
                  selectedColor === variant.value
                    ? "border-[#facc15] bg-[#facc15]/10 text-[#facc15]"
                    : "border-white/30 bg-transparent text-white/80 hover:border-white/50"
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-white/30"
                  style={{ backgroundColor: variant.color }}
                />
                <span>{variant.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Size Selector */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="text-sm font-light text-white/70">Beden</label>
            <a
              href="#size-chart"
              className="text-sm text-white/60 underline hover:text-[#facc15] transition-colors"
            >
              Beden Tablosu
            </a>
          </div>
          <div className="grid grid-cols-4 gap-2">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`py-3 px-4 border text-sm font-light transition-all ${
                  selectedSize === size
                    ? "border-[#facc15] bg-[#facc15]/10 text-[#facc15]"
                    : "border-white/30 bg-transparent text-white/80 hover:border-white/50"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* CTA Button */}
        <Button
          size="lg"
          className="w-full bg-transparent border-2 border-white/30 text-white hover:border-[#facc15] hover:text-[#facc15] rounded-none py-6 text-base font-light tracking-wide transition-all duration-300"
          disabled={!selectedSize}
        >
          {selectedSize ? "Sepete Ekle" : "Beden Seçin"}
        </Button>

        {/* Minimal Info */}
        <div className="pt-4 border-t border-white/10 space-y-2 text-sm text-white/60 font-light">
          <p>Ücretsiz kargo (Türkiye içi)</p>
          <p>14 gün iade garantisi</p>
        </div>
      </div>
    </motion.div>
  )
}


