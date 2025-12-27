"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { motion } from "framer-motion"
import Footer from "@/components/Footer"

export default function RegisterPage() {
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
                  Kayıt Ol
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
                    placeholder="Adınız Soyadınız"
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
                    placeholder="ornek@email.com"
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
                <div>
                  <Label htmlFor="confirmPassword" className="mb-2 block">
                    Şifre Tekrar
                  </Label>
                  <Input
                    id="confirmPassword"
                    type="password"
                    placeholder="••••••••"
                    className="rounded-none border-2 border-gray-300 focus:border-[#0A1A2F]"
                  />
                </div>
                <div className="flex items-start gap-2 text-sm">
                  <input type="checkbox" className="mt-1 w-4 h-4" />
                  <label className="text-gray-600">
                    <Link
                      href="/terms-and-conditions"
                      className="text-[#0A1A2F] underline hover:no-underline"
                      target="_blank"
                    >
                      Kullanım Şartları
                    </Link>
                    'nı ve{" "}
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
                <Button className="w-full bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none py-6 font-bold">
                  Kayıt Ol
                </Button>
                <div className="text-center text-sm text-gray-600 pt-4 border-t border-gray-200">
                  <p>
                    Zaten hesabınız var mı?{" "}
                    <Link
                      href="/account"
                      className="text-[#0A1A2F] font-semibold hover:underline"
                    >
                      Giriş Yap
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

