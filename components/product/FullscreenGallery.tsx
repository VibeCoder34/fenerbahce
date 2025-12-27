"use client"

import Image from "next/image"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

type ColorVariant = "white" | "navy"

interface FullscreenGalleryProps {
  colorVariant: ColorVariant
}

export default function FullscreenGallery({ colorVariant }: FullscreenGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0)

  const whiteImages = [
    { src: "/images/img3.PNG", alt: "Essential - Beyaz - View 1" },
    { src: "/images/img4.PNG", alt: "Essential - Beyaz - View 2" },
    { src: "/images/img5.png", alt: "Essential - Beyaz - View 3" },
    { src: "/images/img6.png", alt: "Essential - Beyaz - View 4" },
  ]

  const navyImages = [
    { src: "/images/img2.png", alt: "Essential - Lacivert - View 1" },
    { src: "/images/img1.png", alt: "Essential - Lacivert - View 2" },
  ]

  const images = colorVariant === "white" ? whiteImages : navyImages

  useEffect(() => {
    setSelectedImage(0)
  }, [colorVariant])

  const safeSelectedImage = Math.min(selectedImage, images.length - 1)
  const currentImage = images[safeSelectedImage]

  if (!currentImage) return null

  return (
    <div className="relative h-screen w-full overflow-hidden bg-[#0a0e27]">
      <AnimatePresence mode="wait">
        <motion.div
          key={`${colorVariant}-${safeSelectedImage}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0"
        >
          <Image
            src={currentImage.src}
            alt={currentImage.alt}
            fill
            className="object-cover"
            priority={safeSelectedImage === 0}
            quality={90}
          />
          <div className="absolute inset-0 bg-[#0a0e27]/20" />
        </motion.div>
      </AnimatePresence>

      {/* Navigation Dots */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`h-1.5 transition-all duration-300 ${
              safeSelectedImage === index
                ? "w-8 bg-[#facc15]"
                : "w-1.5 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`View image ${index + 1}`}
          />
        ))}
      </div>

      {/* Arrow Navigation */}
      {images.length > 1 && (
        <>
          <button
            onClick={() => setSelectedImage((prev) => (prev > 0 ? prev - 1 : images.length - 1))}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all text-white"
            aria-label="Previous image"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={() => setSelectedImage((prev) => (prev < images.length - 1 ? prev + 1 : 0))}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-10 w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-sm transition-all text-white"
            aria-label="Next image"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}
    </div>
  )
}


