"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { CheckCircle2, Home, ShoppingBag } from "lucide-react"
import { motion } from "framer-motion"
import Footer from "@/components/Footer"

export default function OrderSuccessPage() {
  const orderNumber = `#${Math.random().toString(36).substring(2, 10).toUpperCase()}`

  return (
    <>
      <main className="min-h-screen bg-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20"
        >
          {/* Success Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              type: "spring",
              stiffness: 200,
              damping: 15,
              duration: 0.6
            }}
            className="flex justify-center mb-8"
          >
            <div className="relative">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  rotate: [0, 5, -5, 0]
                }}
                transition={{ 
                  duration: 0.5,
                  delay: 0.6,
                  repeat: 1
                }}
                className="w-24 h-24 bg-[#FACC15] rounded-full flex items-center justify-center"
              >
                <CheckCircle2 className="w-16 h-16 text-[#0A1A2F]" />
              </motion.div>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 300 }}
                className="absolute -top-2 -right-2 w-8 h-8 bg-[#0A1A2F] rounded-full flex items-center justify-center"
              >
                <span className="text-white text-xl">🎉</span>
              </motion.div>
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1A2F] mb-4">
              Siparişin Alındı 🎉
            </h1>
            <p className="text-lg text-gray-600 max-w-xl mx-auto">
              Siparişiniz başarıyla alındı. En kısa sürede hazırlanıp kargoya verilecektir.
            </p>
          </motion.div>

          {/* Order Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.4 }}
          >
            <Card className="border-2 border-gray-200 rounded-none mb-8">
              <CardContent className="p-6">
                <div className="mb-4 pb-4 border-b border-gray-200">
                  <p className="text-sm text-gray-600 mb-1">Sipariş Numarası</p>
                  <p className="text-xl font-bold text-[#0A1A2F]">{orderNumber}</p>
                </div>

                <div className="pt-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-lg font-bold text-[#0A1A2F]">
                      Toplam
                    </span>
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6, type: "spring" }}
                      className="text-2xl font-bold text-[#0A1A2F]"
                    >
                      Siparişiniz hazırlanıyor...
                    </motion.span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Social Proof Message */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="text-center mb-8"
          >
            <p className="text-lg font-semibold text-[#0A1A2F]">
              #HepinizeYeteriz ruhunu taşıyorsun.
            </p>
            <p className="text-sm text-gray-600 mt-2">
              Sipariş detayları e-posta adresinize gönderildi.
            </p>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link href="/">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none px-8 py-6 text-base font-bold shadow-lg hover:shadow-xl transition-all"
                >
                  <Home className="w-5 h-5 mr-2" />
                  Ana Sayfaya Dön
                </Button>
              </motion.div>
            </Link>
            <Link href="/product">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full sm:w-auto border-2 border-[#0A1A2F] text-[#0A1A2F] hover:bg-[#0A1A2F] hover:text-white rounded-none px-8 py-6 text-base font-semibold transition-all"
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Ürünü İncele
                </Button>
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>
      </main>
      <Footer />
    </>
  )
}

