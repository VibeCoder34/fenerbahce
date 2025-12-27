"use client"

import Image from "next/image"
import { useState, useEffect } from "react"

type ColorVariant = "white" | "navy"

interface ProductGalleryProps {
  colorVariant: ColorVariant
}

export default function ProductGallery({ colorVariant }: ProductGalleryProps) {
  const [selectedImage, setSelectedImage] = useState(0)

  // Product images based on color variant
  const whiteImages = [
    {
      src: "/images/img3.PNG",
      alt: "Essential - Beyaz - View 1",
    },
    {
      src: "/images/img4.PNG",
      alt: "Essential - Beyaz - View 2",
    },
    {
      src: "/images/img5.png",
      alt: "Essential - Beyaz - View 3",
    },
    {
      src: "/images/img6.png",
      alt: "Essential - Beyaz - View 4",
    },
  ]

  const navyImages = [
    {
      src: "/images/img2.png",
      alt: "Essential - Lacivert - View 1",
    },
    {
      src: "/images/img1.png",
      alt: "Essential - Lacivert - View 2",
    },
  ]

  const images = colorVariant === "white" ? whiteImages : navyImages

  // Reset to first image when color changes and ensure selectedImage is valid
  useEffect(() => {
    setSelectedImage(0)
  }, [colorVariant])

  // Ensure selectedImage is within bounds
  const safeSelectedImage = Math.min(selectedImage, images.length - 1)
  const currentImage = images[safeSelectedImage]

  if (!currentImage) {
    return null
  }

  return (
    <div className="w-full">
      {/* Main Image */}
      <div className="relative aspect-[3/4] w-full bg-gray-50 mb-4">
        <Image
          src={currentImage.src}
          alt={currentImage.alt}
          fill
          className="object-cover"
          priority={safeSelectedImage === 0}
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>

      {/* Thumbnail Grid */}
      <div className={`grid gap-2 ${images.length === 4 ? "grid-cols-4" : "grid-cols-2"}`}>
        {images.map((image, index) => (
          <button
            key={index}
            onClick={() => setSelectedImage(index)}
            className={`relative aspect-[3/4] bg-gray-50 overflow-hidden border-2 transition-colors ${
              safeSelectedImage === index
                ? "border-black"
                : "border-transparent hover:border-gray-300"
            }`}
            aria-label={`View ${image.alt}`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 25vw, 12.5vw"
            />
          </button>
        ))}
      </div>
    </div>
  )
}
