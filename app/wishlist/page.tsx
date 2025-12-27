"use client"

import { useWishlist } from "@/contexts/WishlistContext"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Heart, ShoppingBag, Trash2, ArrowLeft } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useCart } from "@/contexts/CartContext"
import Footer from "@/components/Footer"

export default function WishlistPage() {
  const { items, removeItem } = useWishlist()
  const { addItem } = useCart()

  const handleAddToCart = (item: typeof items[0]) => {
    addItem({
      id: item.id,
      name: item.name,
      price: item.price,
      image: item.image,
      size: item.size,
      color: item.color,
      quantity: 1,
    })
  }

  if (items.length === 0) {
    return (
      <>
        <main className="min-h-screen bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="text-center"
            >
              <div className="mb-8">
                <Heart className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                <h1 className="text-3xl md:text-4xl font-bold text-[#0A1A2F] mb-4">
                  Favorileriniz boş
                </h1>
                <p className="text-gray-600 mb-8">
                  Beğendiğiniz ürünleri favorilerinize ekleyebilirsiniz.
                </p>
              </div>
              <Link href="/product">
                <Button
                  size="lg"
                  className="bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none px-8 py-6 text-base font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  Ürünleri İncele
                </Button>
              </Link>
            </motion.div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <main className="min-h-screen bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12"
        >
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-[#0A1A2F] mb-2">
              Favorilerim
            </h1>
            <p className="text-gray-600">{items.length} ürün favorilerinizde</p>
          </div>

          {/* Wishlist Items */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {items.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2, delay: index * 0.05 }}
                  layout
                >
                  <Card className="border-2 border-gray-200 rounded-none h-full flex flex-col">
                    <CardContent className="p-6 flex flex-col flex-1">
                      {/* Product Image */}
                      <Link href="/product">
                        <motion.div
                          whileHover={{ scale: 1.02 }}
                          transition={{ duration: 0.2 }}
                          className="relative w-full h-64 bg-gray-50 mb-4"
                        >
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          />
                        </motion.div>
                      </Link>

                      {/* Product Info */}
                      <div className="flex-1 mb-4">
                        <h3 className="text-lg font-bold text-[#0A1A2F] mb-2">
                          {item.name}
                        </h3>
                        <div className="flex flex-wrap gap-2 text-sm text-gray-600 mb-3">
                          <span>Renk: {item.color}</span>
                          <span>•</span>
                          <span>Beden: {item.size}</span>
                        </div>
                        <p className="text-2xl font-bold text-[#0A1A2F]">
                          ₺{item.price.toLocaleString("tr-TR")}
                        </p>
                      </div>

                      {/* Actions */}
                      <div className="space-y-2 pt-4 border-t border-gray-200">
                        <Button
                          onClick={() => handleAddToCart(item)}
                          className="w-full bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none font-bold"
                        >
                          <ShoppingBag className="w-4 h-4 mr-2" />
                          Sepete Ekle
                        </Button>
                        <Button
                          onClick={() => removeItem(item.id)}
                          variant="outline"
                          className="w-full border-2 border-red-300 text-red-600 hover:bg-red-50 rounded-none"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Favorilerden Çıkar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Back Button */}
          <div className="mt-8">
            <Link href="/product">
              <Button
                variant="outline"
                className="border-2 border-[#0A1A2F] text-[#0A1A2F] hover:bg-[#0A1A2F] hover:text-white rounded-none py-6 font-semibold"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Alışverişe Devam Et
              </Button>
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  )
}

