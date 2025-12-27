"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { useCart } from "@/contexts/CartContext"
import { motion } from "framer-motion"
import Footer from "@/components/Footer"

export default function CheckoutPage() {
  const router = useRouter()
  const { state, clearCart } = useCart()
  const { items, subtotal, shipping, total } = state
  const [paymentMethod] = useState<"card">("card")
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [agreedToDistanceSales, setAgreedToDistanceSales] = useState(false)
  const [agreedToPrivacy, setAgreedToPrivacy] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const canCompleteOrder = agreedToTerms && agreedToDistanceSales && agreedToPrivacy && items.length > 0

  // Redirect if cart is empty
  useEffect(() => {
    if (items.length === 0) {
      router.push("/cart")
    }
  }, [items.length, router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!canCompleteOrder) return

    setIsSubmitting(true)
    
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000))
    
    // Clear cart and redirect
    clearCart()
    router.push("/order-success")
  }

  if (items.length === 0) {
    return null // Will redirect via useEffect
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
              Ödeme
            </h1>
            <p className="text-gray-600">Siparişinizi tamamlayın</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left: Checkout Form */}
              <div className="lg:col-span-2 space-y-8">
                {/* Contact Information */}
                <Card className="border-2 border-gray-200 rounded-none">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-[#0A1A2F]">
                      İletişim Bilgileri
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="email" className="mb-2 block">
                        E-posta
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="ornek@email.com"
                        required
                        className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="mb-2 block">
                        Telefon
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="05XX XXX XX XX"
                        required
                        className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Shipping Address */}
                <Card className="border-2 border-gray-200 rounded-none">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-[#0A1A2F]">
                      Teslimat Adresi
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="fullName" className="mb-2 block">
                        Ad Soyad
                      </Label>
                      <Input
                        id="fullName"
                        type="text"
                        placeholder="Adınız Soyadınız"
                        required
                        className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                      />
                    </div>
                    <div>
                      <Label htmlFor="address" className="mb-2 block">
                        Adres
                      </Label>
                      <Input
                        id="address"
                        type="text"
                        placeholder="Mahalle, Sokak, Bina No, Daire No"
                        required
                        className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city" className="mb-2 block">
                          Şehir
                        </Label>
                        <Input
                          id="city"
                          type="text"
                          placeholder="İstanbul"
                          required
                          className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                        />
                      </div>
                      <div>
                        <Label htmlFor="district" className="mb-2 block">
                          İlçe
                        </Label>
                        <Input
                          id="district"
                          type="text"
                          placeholder="Kadıköy"
                          required
                          className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="postalCode" className="mb-2 block">
                        Posta Kodu
                      </Label>
                      <Input
                        id="postalCode"
                        type="text"
                        placeholder="34000"
                        required
                        className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                      />
                    </div>
                  </CardContent>
                </Card>

                {/* Payment Method */}
                <Card className="border-2 border-gray-200 rounded-none">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-[#0A1A2F]">
                      Ödeme Yöntemi
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Payment Method Info */}
                    <div className="p-4 border-2 border-[#0A1A2F] bg-[#0A1A2F] text-white rounded-none">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold">Kredi / Banka Kartı</span>
                        <div className="flex gap-2">
                          <span className="text-xs">VISA</span>
                          <span className="text-xs">MASTER</span>
                        </div>
                      </div>
                    </div>

                    {/* Payment Method Logos */}
                    <div className="pt-4 border-t border-gray-200">
                      <p className="text-xs text-gray-600 mb-2">Kabul edilen ödeme yöntemleri:</p>
                      <div className="flex items-center gap-3 flex-wrap">
                        <div className="px-3 py-2 bg-white border border-gray-200 text-xs font-semibold text-gray-700">
                          VISA
                        </div>
                        <div className="px-3 py-2 bg-white border border-gray-200 text-xs font-semibold text-gray-700">
                          MASTERCARD
                        </div>
                        <div className="px-3 py-2 bg-white border border-gray-200 text-xs font-semibold text-gray-700">
                          TROY
                        </div>
                      </div>
                    </div>

                    {/* Credit Card Form */}
                    <div className="space-y-4 pt-4 border-t border-gray-200">
                        <div>
                          <Label htmlFor="cardNumber" className="mb-2 block">
                            Kart Numarası
                          </Label>
                          <Input
                            id="cardNumber"
                            type="text"
                            placeholder="1234 5678 9012 3456"
                            maxLength={19}
                            className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <Label htmlFor="expiry" className="mb-2 block">
                              Son Kullanma
                            </Label>
                            <Input
                              id="expiry"
                              type="text"
                              placeholder="MM/YY"
                              maxLength={5}
                              className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                            />
                          </div>
                          <div>
                            <Label htmlFor="cvv" className="mb-2 block">
                              CVV
                            </Label>
                            <Input
                              id="cvv"
                              type="text"
                              placeholder="123"
                              maxLength={3}
                              className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                            />
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="cardName" className="mb-2 block">
                            Kart Üzerindeki İsim
                          </Label>
                          <Input
                            id="cardName"
                            type="text"
                            placeholder="AD SOYAD"
                            className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                          />
                        </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Legal Checkboxes */}
                <Card className="border-2 border-gray-200 rounded-none">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="terms"
                        checked={agreedToTerms}
                        onChange={(e) => setAgreedToTerms(e.target.checked)}
                        className="mt-1"
                      />
                      <label
                        htmlFor="terms"
                        className="text-sm cursor-pointer flex-1"
                      >
                        <Link
                          href="/terms-and-conditions"
                          className="text-[#0A1A2F] underline hover:no-underline"
                          target="_blank"
                        >
                          Kullanım Şartları
                        </Link>
                        'nı okudum ve kabul ediyorum.
                      </label>
                    </div>
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="distanceSales"
                        checked={agreedToDistanceSales}
                        onChange={(e) => setAgreedToDistanceSales(e.target.checked)}
                        className="mt-1"
                      />
                      <label
                        htmlFor="distanceSales"
                        className="text-sm cursor-pointer flex-1"
                      >
                        <Link
                          href="/distance-sales-agreement"
                          className="text-[#0A1A2F] underline hover:no-underline"
                          target="_blank"
                        >
                          Mesafeli Satış Sözleşmesi
                        </Link>
                        'ni okudum ve kabul ediyorum.
                      </label>
                    </div>
                    <div className="flex items-start gap-3">
                      <Checkbox
                        id="privacy"
                        checked={agreedToPrivacy}
                        onChange={(e) => setAgreedToPrivacy(e.target.checked)}
                        className="mt-1"
                      />
                      <label
                        htmlFor="privacy"
                        className="text-sm cursor-pointer flex-1"
                      >
                        <Link
                          href="/privacy-policy"
                          className="text-[#0A1A2F] underline hover:no-underline"
                          target="_blank"
                        >
                          Gizlilik Politikası
                        </Link>
                        'nı okudum ve kabul ediyorum.
                      </label>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Right: Order Summary */}
              <div className="lg:col-span-1">
                <div className="lg:sticky lg:top-8">
                  {/* Desktop Order Summary */}
                  <Card className="border-2 border-gray-200 rounded-none hidden lg:block">
                    <CardHeader>
                      <CardTitle className="text-xl font-bold text-[#0A1A2F]">
                        Sipariş Özeti
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {/* Product Previews */}
                      <div className="space-y-4 pb-4 border-b border-gray-200 max-h-64 overflow-y-auto">
                        {items.map((item) => (
                          <div key={item.id} className="flex gap-4">
                            <div className="relative w-20 h-20 bg-gray-50 flex-shrink-0">
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover"
                                sizes="80px"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h3 className="font-semibold text-[#0A1A2F] text-sm mb-1">
                                {item.name}
                              </h3>
                              <p className="text-xs text-gray-600 mb-1">
                                {item.color} • {item.size} • Adet: {item.quantity}
                              </p>
                              <p className="text-sm font-bold text-[#0A1A2F]">
                                ₺{(item.price * item.quantity).toLocaleString("tr-TR")}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Price Breakdown */}
                      <div className="space-y-2 pb-4 border-b border-gray-200">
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
                        <span className="text-2xl font-bold text-[#0A1A2F]">
                          ₺{total.toLocaleString("tr-TR")}
                        </span>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Mobile Order Summary (Accordion) */}
                  <Accordion type="single" className="lg:hidden">
                    <AccordionItem value="summary" className="border-2 border-gray-200 rounded-none">
                      <AccordionTrigger value="summary" className="px-4 py-3 font-bold text-[#0A1A2F]">
                        Sipariş Özeti
                      </AccordionTrigger>
                      <AccordionContent value="summary" className="px-4 pb-4 space-y-4">
                        <div className="space-y-4 pb-4 border-b border-gray-200 max-h-64 overflow-y-auto">
                          {items.map((item) => (
                            <div key={item.id} className="flex gap-4">
                              <div className="relative w-20 h-20 bg-gray-50 flex-shrink-0">
                                <Image
                                  src={item.image}
                                  alt={item.name}
                                  fill
                                  className="object-cover"
                                  sizes="80px"
                                />
                              </div>
                              <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-[#0A1A2F] text-sm mb-1">
                                  {item.name}
                                </h3>
                                <p className="text-xs text-gray-600 mb-1">
                                  {item.color} • {item.size} • Adet: {item.quantity}
                                </p>
                                <p className="text-sm font-bold text-[#0A1A2F]">
                                  ₺{(item.price * item.quantity).toLocaleString("tr-TR")}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                        <div className="space-y-2 pb-4 border-b border-gray-200">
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
                        <div className="flex justify-between items-baseline pt-2">
                          <span className="text-lg font-bold text-[#0A1A2F]">
                            Toplam
                          </span>
                          <span className="text-2xl font-bold text-[#0A1A2F]">
                            ₺{total.toLocaleString("tr-TR")}
                          </span>
                        </div>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>

                  {/* Security Badges */}
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <p className="text-xs text-gray-500 mb-2 text-center">Güvenli Ödeme</p>
                    <div className="flex items-center justify-center gap-2 flex-wrap mb-4">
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

                  {/* Complete Order Button */}
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={!canCompleteOrder || isSubmitting}
                      className="w-full bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none py-6 text-base font-bold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <motion.span
                            animate={{ rotate: 360 }}
                            transition={{ duration: 0.6, repeat: Infinity, ease: "linear" }}
                          >
                            ⏳
                          </motion.span>
                          İşleniyor...
                        </span>
                      ) : (
                        "Siparişi Tamamla"
                      )}
                    </Button>
                  </motion.div>
                </div>
              </div>
            </div>
          </form>
        </motion.div>
      </main>
      <Footer />
    </>
  )
}

