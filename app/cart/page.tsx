"use client"

import { useCart } from "@/contexts/CartContext"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Minus, Plus, Trash2, ArrowLeft, Lock, Truck, Shield, ShoppingBag } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import Footer from "@/components/Footer"

export default function CartPage() {
  const { state, updateQuantity, removeItem } = useCart()
  const { items, subtotal, shipping, total } = state

  const handleQuantityChange = (id: string, delta: number) => {
    const item = items.find((item) => item.id === id)
    if (item) {
      updateQuantity(id, item.quantity + delta)
    }
  }

  // Empty state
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
                <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
                <h1 className="text-3xl md:text-4xl font-bold text-[#0A1A2F] mb-4">
                  Sepetin şu an boş
                </h1>
                <p className="text-gray-600 mb-8">
                  Sepetinize henüz ürün eklenmemiş.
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
              Sepetim
            </h1>
            <p className="text-gray-600">Ürünlerinizi kontrol edin</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence mode="popLayout">
                {items.map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -20, scale: 0.95 }}
                    transition={{ duration: 0.2, delay: index * 0.05 }}
                    layout
                  >
                    <Card className="border-2 border-gray-200 rounded-none">
                      <CardContent className="p-6">
                        <div className="flex flex-col sm:flex-row gap-6">
                          {/* Product Image */}
                          <motion.div
                            whileHover={{ scale: 1.02 }}
                            transition={{ duration: 0.2 }}
                            className="relative w-full sm:w-32 h-48 sm:h-32 bg-gray-50 flex-shrink-0"
                          >
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              className="object-cover"
                              sizes="(max-width: 640px) 100vw, 128px"
                            />
                          </motion.div>

                          {/* Product Info */}
                          <div className="flex-1 space-y-4">
                            <div>
                              <h2 className="text-xl font-bold text-[#0A1A2F] mb-2">
                                {item.name}
                              </h2>
                              <div className="flex flex-wrap gap-2 text-sm text-gray-600">
                                <span>Renk: {item.color}</span>
                                <span>•</span>
                                <span>Beden: {item.size}</span>
                              </div>
                            </div>

                            {/* Quantity Controls */}
                            <div className="flex items-center gap-4">
                              <label className="text-sm font-semibold text-gray-700">
                                Adet:
                              </label>
                              <div className="flex items-center border-2 border-gray-300">
                                <motion.button
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => handleQuantityChange(item.id, -1)}
                                  className="p-2 hover:bg-gray-100 transition-colors"
                                  aria-label="Azalt"
                                >
                                  <Minus className="w-4 h-4" />
                                </motion.button>
                                <span className="px-4 py-2 min-w-[3rem] text-center font-semibold">
                                  {item.quantity}
                                </span>
                                <motion.button
                                  whileTap={{ scale: 0.95 }}
                                  onClick={() => handleQuantityChange(item.id, 1)}
                                  className="p-2 hover:bg-gray-100 transition-colors"
                                  aria-label="Artır"
                                >
                                  <Plus className="w-4 h-4" />
                                </motion.button>
                              </div>
                            </div>

                            {/* Price and Remove */}
                            <div className="flex items-center justify-between pt-2 border-t border-gray-200">
                              <div>
                                <span className="text-2xl font-bold text-[#0A1A2F]">
                                  ₺{(item.price * item.quantity).toLocaleString("tr-TR")}
                                </span>
                                <span className="text-sm text-gray-500 ml-2">
                                  (₺{item.price.toLocaleString("tr-TR")} x {item.quantity})
                                </span>
                              </div>
                              <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => removeItem(item.id)}
                                className="flex items-center gap-2 text-red-600 hover:text-red-700 text-sm font-semibold transition-colors"
                                aria-label="Ürünü kaldır"
                              >
                                <Trash2 className="w-4 h-4" />
                                Kaldır
                              </motion.button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Continue Shopping */}
              <Link href="/product">
                <motion.div whileHover={{ x: -4 }} whileTap={{ scale: 0.98 }}>
                  <Button
                    variant="outline"
                    className="w-full border-2 border-[#0A1A2F] text-[#0A1A2F] hover:bg-[#0A1A2F] hover:text-white rounded-none py-6 font-semibold transition-all"
                  >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    Alışverişe Devam Et
                  </Button>
                </motion.div>
              </Link>
            </div>

            {/* Right: Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="lg:sticky lg:top-8"
              >
                <Card className="border-2 border-gray-200 rounded-none">
                  <CardContent className="p-6 space-y-6">
                    <h3 className="text-xl font-bold text-[#0A1A2F]">
                      Sipariş Özeti
                    </h3>

                    {/* Price Breakdown */}
                    <div className="space-y-3 border-b border-gray-200 pb-4">
                      <div className="flex justify-between text-gray-700">
                        <span>Ara Toplam</span>
                        <span className="font-semibold">
                          ₺{subtotal.toLocaleString("tr-TR")}
                        </span>
                      </div>
                      <div className="flex justify-between text-gray-700">
                        <span>Kargo</span>
                        <span className="font-semibold text-green-600">
                          {shipping === 0 ? "Ücretsiz" : `₺${shipping.toLocaleString("tr-TR")}`}
                        </span>
                      </div>
                    </div>

                    {/* Total */}
                    <div className="flex justify-between items-baseline pt-2">
                      <span className="text-lg font-bold text-[#0A1A2F]">
                        Toplam
                      </span>
                      <motion.span
                        key={total}
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        className="text-3xl font-bold text-[#0A1A2F]"
                      >
                        ₺{total.toLocaleString("tr-TR")}
                      </motion.span>
                    </div>

                    {/* Primary CTA */}
                    <Link href="/checkout">
                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button
                          size="lg"
                          className="w-full bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none py-6 text-base font-bold shadow-lg hover:shadow-xl transition-all"
                        >
                          Ödemeye Geç
                        </Button>
                      </motion.div>
                    </Link>

                    {/* Trust Signals */}
                    <div className="pt-4 space-y-3 text-sm text-gray-600 border-t border-gray-200">
                      <div className="flex items-center gap-2">
                        <Lock className="w-4 h-4 text-[#0A1A2F]" />
                        <span>Güvenli ödeme (SSL)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Truck className="w-4 h-4 text-[#0A1A2F]" />
                        <span>Hızlı kargo</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Shield className="w-4 h-4 text-[#0A1A2F]" />
                        <span>14 gün iade garantisi</span>
                      </div>
                    </div>

                    {/* Security Badges */}
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-500 mb-2 text-center">Güvenli Ödeme</p>
                      <div className="flex items-center justify-center gap-2 flex-wrap">
                        <div className="px-2 py-1 bg-gray-100 text-[10px] font-semibold text-gray-600">
                          SSL
                        </div>
                        <div className="px-2 py-1 bg-gray-100 text-[10px] font-semibold text-gray-600">
                          256-BIT
                        </div>
                        <div className="px-2 py-1 bg-gray-100 text-[10px] font-semibold text-gray-600">
                          PCI DSS
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </main>
      <Footer />
    </>
  )
}
