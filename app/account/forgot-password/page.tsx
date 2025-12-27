"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { motion } from "framer-motion"
import Footer from "@/components/Footer"

export default function ForgotPasswordPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <Link href="/account">
              <Button
                variant="ghost"
                className="mb-8 text-[#0A1A2F] hover:text-[#0A1A2F] hover:bg-gray-100"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Geri Dön
              </Button>
            </Link>

            <Card className="border-2 border-gray-200 rounded-none">
              <CardHeader>
                <CardTitle className="text-2xl font-bold text-[#0A1A2F]">
                  Şifremi Unuttum
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-600 text-sm">
                  E-posta adresinize şifre sıfırlama bağlantısı göndereceğiz.
                </p>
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
                <Button className="w-full bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none py-6 font-bold">
                  Şifre Sıfırlama Bağlantısı Gönder
                </Button>
                <div className="text-center text-sm text-gray-600 pt-4 border-t border-gray-200">
                  <Link
                    href="/account"
                    className="text-[#0A1A2F] font-semibold hover:underline"
                  >
                    Giriş sayfasına dön
                  </Link>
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

