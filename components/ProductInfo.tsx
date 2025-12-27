"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Truck, RotateCcw } from "lucide-react"

type ColorVariant = "white" | "navy"

interface ProductInfoProps {
  selectedColor: ColorVariant
  onColorChange: (color: ColorVariant) => void
}

export default function ProductInfo({ selectedColor, onColorChange }: ProductInfoProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)

  const sizes = ["S", "M", "L", "XL"]
  
  const colorVariants = [
    { name: "Beyaz", value: "white" as ColorVariant, color: "#FFFFFF" },
    { name: "Lacivert", value: "navy" as ColorVariant, color: "#0A1A2F" },
  ]

  return (
    <div className="sticky top-8 h-fit">
      <div className="space-y-6">
        {/* Product Name */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-black mb-2">
            Essential Oversize Sweatshirt
          </h1>
          <p className="text-2xl md:text-3xl font-medium text-black">
            ₺899
          </p>
        </div>

        {/* Description */}
        <p className="text-base text-gray-700 leading-relaxed">
          Premium cotton sweatshirt with minimal design. Oversize fit, unisex.
          Made in Turkey with ethical manufacturing standards.
        </p>

        {/* Color Selector */}
        <div>
          <label className="text-sm font-medium text-black mb-3 block">Renk</label>
          <div className="flex gap-3">
            {colorVariants.map((variant) => (
              <button
                key={variant.value}
                onClick={() => onColorChange(variant.value)}
                className={`flex items-center gap-2 py-2 px-4 border-2 text-sm font-medium transition-all ${
                  selectedColor === variant.value
                    ? "border-black bg-black text-white"
                    : "border-gray-300 bg-white text-black hover:border-black"
                }`}
              >
                <span
                  className="w-4 h-4 rounded-full border border-gray-300"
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
            <label className="text-sm font-medium text-black">Size</label>
            <a
              href="#size-chart"
              className="text-sm text-gray-600 underline hover:text-black"
            >
              Size Guide
            </a>
          </div>
          <div className="grid grid-cols-4 gap-3">
            {sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`py-3 px-4 border-2 text-sm font-medium transition-all ${
                  selectedSize === size
                    ? "border-black bg-black text-white"
                    : "border-gray-300 bg-white text-black hover:border-black"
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
          className="w-full bg-black text-white hover:bg-gray-900 text-base py-6 rounded-none"
          disabled={!selectedSize}
        >
          {selectedSize ? "Satın Al" : "Size Seçin"}
        </Button>

        {/* Shipping & Returns Info */}
        <div className="space-y-3 pt-4 border-t border-gray-200">
          <div className="flex items-start gap-3">
            <Truck className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-black">Free Shipping</p>
              <p className="text-sm text-gray-600">2–3 business days within Turkey</p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <RotateCcw className="w-5 h-5 text-black mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-black">14-Day Returns</p>
              <p className="text-sm text-gray-600">Unworn items only</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

