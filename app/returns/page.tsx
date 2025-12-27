"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Package, AlertCircle } from "lucide-react"
import { motion } from "framer-motion"
import Footer from "@/components/Footer"

export default function ReturnsPage() {
  const [selectedReason, setSelectedReason] = useState("")

  const returnReasons = [
    "Ürün beklentilerimi karşılamadı",
    "Yanlış beden seçtim",
    "Ürün hasarlı geldi",
    "Farklı bir ürün istiyorum",
    "Diğer",
  ]

  return (
    <>
      <main className="min-h-screen bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Link href="/account/orders">
              <Button
                variant="ghost"
                className="mb-8 text-[#0A1A2F] hover:text-[#0A1A2F] hover:bg-gray-100"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Siparişlerime Dön
              </Button>
            </Link>

            <h1 className="text-3xl md:text-4xl font-bold text-[#0A1A2F] mb-8">
              İade / İptal Talebi
            </h1>

            <div className="space-y-6">
              {/* Info Card */}
              <Card className="border-2 border-blue-200 bg-blue-50 rounded-none">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <AlertCircle className="w-6 h-6 text-blue-600 flex-shrink-0 mt-1" />
                    <div className="space-y-2 text-sm">
                      <p className="font-semibold text-blue-900">
                        İade Koşulları:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-blue-800">
                        <li>14 gün içinde iade hakkınız bulunmaktadır</li>
                        <li>Ürün orijinal ambalajında ve etiketli olmalıdır</li>
                        <li>Kullanılmamış ve yıkanmamış olmalıdır</li>
                        <li>İade kargo ücreti müşteriye aittir</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Return Form */}
              <Card className="border-2 border-gray-200 rounded-none">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-[#0A1A2F]">
                    İade Formu
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <Label htmlFor="orderNumber" className="mb-2 block">
                      Sipariş Numarası
                    </Label>
                    <Input
                      id="orderNumber"
                      type="text"
                      placeholder="ORD-2024-001"
                      className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                    />
                  </div>

                  <div>
                    <Label className="mb-3 block">İade Nedeni</Label>
                    <div className="space-y-2">
                      {returnReasons.map((reason) => (
                        <label
                          key={reason}
                          className="flex items-center gap-3 p-3 border-2 border-gray-200 rounded-none cursor-pointer hover:border-[#0A1A2F] transition-colors"
                        >
                          <input
                            type="radio"
                            name="reason"
                            value={reason}
                            checked={selectedReason === reason}
                            onChange={(e) => setSelectedReason(e.target.value)}
                            className="w-4 h-4 text-[#0A1A2F]"
                          />
                          <span className="text-sm">{reason}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="details" className="mb-2 block">
                      Açıklama (İsteğe bağlı)
                    </Label>
                    <textarea
                      id="details"
                      rows={4}
                      placeholder="İade talebiniz hakkında ek bilgi veriniz..."
                      className="w-full px-3 py-2 border-2 border-gray-300 rounded-none focus:border-[#0A1A2F] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="pt-4 border-t border-gray-200">
                    <Button className="w-full bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none py-6 font-bold">
                      İade Talebi Gönder
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <Card className="border-2 border-gray-200 rounded-none">
                <CardContent className="p-6">
                  <div className="flex gap-4">
                    <Package className="w-6 h-6 text-[#0A1A2F] flex-shrink-0" />
                    <div className="space-y-2 text-sm">
                      <p className="font-semibold text-[#0A1A2F]">
                        İade Adresi
                      </p>
                      <p className="text-gray-600">
                        İade edilecek ürünü aşağıdaki adrese göndermeniz gerekmektedir.
                        Kargo takip numaranızı{" "}
                        <Link
                          href="/contact"
                          className="text-[#0A1A2F] underline hover:no-underline"
                        >
                          iletişim
                        </Link>{" "}
                        sayfamızdan bize ulaştırabilirsiniz.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}

