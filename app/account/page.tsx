"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Package, Heart, LogOut, ArrowLeft } from "lucide-react"
import { motion } from "framer-motion"
import Footer from "@/components/Footer"

export default function AccountPage() {
  const [isLoggedIn] = useState(false) // Mock: Always show login form for now

  if (!isLoggedIn) {
    return (
      <>
        <main className="min-h-screen bg-white">
          <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <Link href="/">
                <Button
                  variant="ghost"
                  className="mb-8 text-[#0A1A2F] hover:text-[#0A1A2F] hover:bg-gray-100"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Ana Sayfaya Dön
                </Button>
              </Link>

              <Card className="border-2 border-gray-200 rounded-none">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-[#0A1A2F]">
                    Giriş Yap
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
                      className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                    />
                  </div>
                  <div>
                    <Label htmlFor="password" className="mb-2 block">
                      Şifre
                    </Label>
                    <Input
                      id="password"
                      type="password"
                      placeholder="••••••••"
                      className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                    />
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4" />
                      <span className="text-gray-600">Beni hatırla</span>
                    </label>
                    <Link
                      href="/account/forgot-password"
                      className="text-[#0A1A2F] hover:underline"
                    >
                      Şifremi unuttum
                    </Link>
                  </div>
                  <Button
                    className="w-full bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none py-6 font-bold"
                  >
                    Giriş Yap
                  </Button>
                  <div className="text-center text-sm text-gray-600 pt-4 border-t border-gray-200">
                    <p>
                      Hesabınız yok mu?{" "}
                      <Link
                        href="/account/register"
                        className="text-[#0A1A2F] font-semibold hover:underline"
                      >
                        Kayıt Ol
                      </Link>
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </main>
        <Footer />
      </>
    )
  }

  // Profile view (when logged in)
  return (
    <>
      <main className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <h1 className="text-3xl md:text-4xl font-bold text-[#0A1A2F] mb-8">
              Hesabım
            </h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Navigation */}
              <div className="space-y-2">
                <Link href="/account/orders">
                  <Card className="border-2 border-gray-200 rounded-none hover:border-[#0A1A2F] transition-colors cursor-pointer">
                    <CardContent className="p-4 flex items-center gap-3">
                      <Package className="w-5 h-5 text-[#0A1A2F]" />
                      <span className="font-semibold">Siparişlerim</span>
                    </CardContent>
                  </Card>
                </Link>
                <Link href="/wishlist">
                  <Card className="border-2 border-gray-200 rounded-none hover:border-[#0A1A2F] transition-colors cursor-pointer">
                    <CardContent className="p-4 flex items-center gap-3">
                      <Heart className="w-5 h-5 text-[#0A1A2F]" />
                      <span className="font-semibold">Favorilerim</span>
                    </CardContent>
                  </Card>
                </Link>
                <Card className="border-2 border-gray-200 rounded-none hover:border-red-300 transition-colors cursor-pointer">
                  <CardContent className="p-4 flex items-center gap-3">
                    <LogOut className="w-5 h-5 text-red-600" />
                    <span className="font-semibold text-red-600">Çıkış Yap</span>
                  </CardContent>
                </Card>
              </div>

              {/* Profile Info */}
              <div className="md:col-span-2">
                <Card className="border-2 border-gray-200 rounded-none">
                  <CardHeader>
                    <CardTitle className="text-xl font-bold text-[#0A1A2F]">
                      Kişisel Bilgiler
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="name" className="mb-2 block">
                        Ad Soyad
                      </Label>
                      <Input
                        id="name"
                        type="text"
                        defaultValue="Örnek Kullanıcı"
                        className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="mb-2 block">
                        E-posta
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        defaultValue="ornek@email.com"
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
                        defaultValue="05XX XXX XX XX"
                        className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                      />
                    </div>
                    <Button className="bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none font-bold">
                      Bilgileri Güncelle
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}

