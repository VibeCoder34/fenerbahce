"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Heart, ZoomIn } from "lucide-react"
import SizeChart from "@/components/SizeChart"
import { motion, AnimatePresence } from "framer-motion"
import { useCart } from "@/contexts/CartContext"
import { useWishlist } from "@/contexts/WishlistContext"
import { Toast } from "@/components/ui/toast"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

type ColorVariant = "white" | "navy"

export default function ProductHero() {
  const { addItem } = useCart()
  const { toggleItem, isInWishlist } = useWishlist()
  const [selectedColor, setSelectedColor] = useState<ColorVariant>("navy")
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [isZoomed, setIsZoomed] = useState(false)
  const [zoomPosition, setZoomPosition] = useState({ x: 0, y: 0 })
  const [isAdding, setIsAdding] = useState(false)
  const [showToast, setShowToast] = useState(false)
  const [showWishlistToast, setShowWishlistToast] = useState(false)

  // Product images by color variant
  const navyImages = [
    { src: "/images/img2.png", alt: "Essential Sweatshirt - Lacivert - View 1" },
    { src: "/images/img1.png", alt: "Essential Sweatshirt - Lacivert - View 2" },
  ]

  const whiteImages = [
    { src: "/images/img3.PNG", alt: "Essential Sweatshirt - Beyaz - View 1" },
    { src: "/images/img4.PNG", alt: "Essential Sweatshirt - Beyaz - View 2" },
    { src: "/images/img5.png", alt: "Essential Sweatshirt - Beyaz - View 3" },
    { src: "/images/img6.png", alt: "Essential Sweatshirt - Beyaz - View 4" },
  ]

  const images = selectedColor === "navy" ? navyImages : whiteImages

  const sizes = ["S", "M", "L", "XL", "XXL"]

  const colorVariants = [
    { name: "Lacivert", value: "navy" as ColorVariant, color: "#0A1A2F" },
    { name: "Beyaz", value: "white" as ColorVariant, color: "#FFFFFF" },
  ]

  // Reset to first image when color changes
  const handleColorChange = (color: ColorVariant) => {
    setSelectedColor(color)
    setSelectedImage(0)
    setIsZoomed(false)
  }

  // Reset zoom when color or image changes
  useEffect(() => {
    setIsZoomed(false)
  }, [selectedColor, selectedImage])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    setZoomPosition({ x, y })
  }

  const handleAddToCart = () => {
    if (!selectedSize) return

    setIsAdding(true)
    
    // Generate unique ID for cart item (color + size combination)
    const itemId = `sweatshirt-${selectedColor}-${selectedSize}`
    const colorName = selectedColor === "navy" ? "Lacivert" : "Beyaz"
    const mainImage = selectedColor === "navy" ? "/images/img2.png" : "/images/img3.PNG"

    addItem({
      id: itemId,
      name: "Essential Oversize Sweatshirt",
      price: 899,
      image: mainImage,
      size: selectedSize,
      color: colorName,
      quantity: 1,
    })

    // Show toast and reset button state
    setTimeout(() => {
      setIsAdding(false)
      setShowToast(true)
    }, 300)
  }

  const handleToggleWishlist = () => {
    if (!selectedSize) return

    const itemId = `sweatshirt-${selectedColor}-${selectedSize}`
    const colorName = selectedColor === "navy" ? "Lacivert" : "Beyaz"
    const mainImage = selectedColor === "navy" ? "/images/img2.png" : "/images/img3.PNG"

    toggleItem({
      id: itemId,
      name: "Essential Oversize Sweatshirt",
      price: 899,
      image: mainImage,
      size: selectedSize,
      color: colorName,
    })

    setShowWishlistToast(true)
  }

  const currentWishlistId = selectedSize ? `sweatshirt-${selectedColor}-${selectedSize}` : null
  const isWishlisted = currentWishlistId ? isInWishlist(currentWishlistId) : false

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Left: Image Gallery */}
          <div className="space-y-4">
            {/* Main Image with Zoom */}
            <div
              className="relative aspect-[3/4] w-full bg-gray-50 overflow-hidden group cursor-zoom-in"
              onMouseEnter={() => setIsZoomed(true)}
              onMouseLeave={() => setIsZoomed(false)}
              onMouseMove={handleMouseMove}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${selectedColor}-${selectedImage}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={images[selectedImage].src}
                    alt={images[selectedImage].alt}
                    fill
                    className={`object-cover transition-transform duration-300 ${
                      isZoomed ? "scale-150" : "scale-100"
                    }`}
                    style={{
                      transformOrigin: isZoomed ? `${zoomPosition.x}% ${zoomPosition.y}%` : "center center",
                    }}
                    priority={selectedImage === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </motion.div>
              </AnimatePresence>
              {/* Zoom Indicator */}
              {isZoomed && (
                <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1.5 rounded text-xs flex items-center gap-2 z-10">
                  <ZoomIn className="w-4 h-4" />
                  <span>Yakınlaştır</span>
                </div>
              )}
            </div>

            {/* Thumbnail Gallery */}
            <div className={`grid gap-3 ${images.length === 2 ? "grid-cols-2" : "grid-cols-4"}`}>
              {images.map((image, index) => (
                <button
                  key={`${selectedColor}-${index}`}
                  onClick={() => setSelectedImage(index)}
                  className={`relative aspect-[3/4] bg-gray-50 overflow-hidden border-2 transition-all ${
                    selectedImage === index
                      ? "border-[#0A1A2F] ring-2 ring-[#0A1A2F]/20"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                  aria-label={`View ${image.alt}`}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col justify-center space-y-6">
            {/* Product Title & Slogan */}
            <div>
              <div className="mb-4">
                <span className="inline-block px-4 py-2 bg-[#FACC15] text-[#0A1A2F] text-sm font-bold tracking-wide">
                  #hepinizeyeteriz
                </span>
              </div>
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1A2F] mb-3">
                Essential Oversize Sweatshirt
              </h1>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-2">
              <span className="text-3xl md:text-4xl font-bold text-[#0A1A2F]">₺899</span>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2 text-sm">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-700 font-semibold">Stokta var</span>
              <span className="text-gray-500">(Son {Math.floor(Math.random() * 5) + 1} adet)</span>
            </div>

            {/* Color Selector */}
            <div>
              <label className="text-sm font-semibold text-gray-700 mb-3 block">Renk</label>
              <div className="flex gap-3">
                {colorVariants.map((variant) => (
                  <button
                    key={variant.value}
                    onClick={() => handleColorChange(variant.value)}
                    className={`flex items-center gap-2 py-2.5 px-4 border-2 text-sm font-semibold transition-all ${
                      selectedColor === variant.value
                        ? "border-[#0A1A2F] bg-[#0A1A2F] text-white"
                        : "border-gray-300 bg-white text-gray-700 hover:border-[#0A1A2F]"
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-gray-300"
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
                <label className="text-sm font-semibold text-gray-700">Beden</label>
                <Dialog>
                  <DialogTrigger asChild>
                    <button className="text-sm text-[#0A1A2F] underline hover:no-underline">
                      Beden Tablosu
                    </button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Beden Tablosu</DialogTitle>
                    </DialogHeader>
                    <SizeChart />
                  </DialogContent>
                </Dialog>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-3 px-4 border-2 text-sm font-semibold transition-all ${
                      selectedSize === size
                        ? "border-[#0A1A2F] bg-[#0A1A2F] text-white"
                        : "border-gray-300 bg-white text-gray-700 hover:border-[#0A1A2F]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className="space-y-3 pt-4">
              <motion.div
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.1 }}
              >
                <Button
                  size="lg"
                  onClick={handleAddToCart}
                  className="w-full bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 text-base py-6 font-bold rounded-none shadow-lg hover:shadow-xl transition-all duration-300"
                  disabled={!selectedSize || isAdding}
                >
                  {isAdding ? (
                    <span className="flex items-center gap-2">
                      <motion.span
                        animate={{ rotate: 360 }}
                        transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
                      >
                        ⏳
                      </motion.span>
                      Ekleniyor...
                    </span>
                  ) : selectedSize ? (
                    "Sepete Ekle - ₺899"
                  ) : (
                    "Beden Seçin"
                  )}
                </Button>
              </motion.div>
              <motion.div whileTap={{ scale: 0.98 }}>
                <Button
                  size="lg"
                  onClick={handleToggleWishlist}
                  disabled={!selectedSize}
                  className={`w-full border-2 py-6 font-semibold rounded-none transition-all duration-300 ${
                    isWishlisted
                      ? "bg-[#0A1A2F] border-[#0A1A2F] text-white"
                      : "bg-transparent border-[#0A1A2F] text-[#0A1A2F] hover:bg-[#0A1A2F] hover:text-white"
                  }`}
                >
                  <Heart className={`w-5 h-5 mr-2 ${isWishlisted ? "fill-current" : ""}`} />
                  {isWishlisted ? "Favorilerden Çıkar" : "Favorilere Ekle"}
                </Button>
              </motion.div>
            </div>

            {/* Quick Info */}
            <div className="pt-4 border-t border-gray-200 space-y-2 text-sm text-gray-600">
              <p>✓ Ücretsiz kargo (Türkiye içi)</p>
              <p>✓ 14 gün iade garantisi</p>
              <p>✓ Güvenli ödeme</p>
            </div>
          </div>
        </div>
      </div>
      <Toast
        message="Ürün sepete eklendi"
        isVisible={showToast}
        onClose={() => setShowToast(false)}
        showCartButton={true}
      />
      <Toast
        message={isWishlisted ? "Favorilerden çıkarıldı" : "Favorilere eklendi"}
        isVisible={showWishlistToast}
        onClose={() => setShowWishlistToast(false)}
      />
    </section>
  )
}

