"use client"

import { useState } from "react"
import { Instagram, Mail } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"

export default function Footer() {
  const [email, setEmail] = useState("")
  const [isSubscribed, setIsSubscribed] = useState(false)

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setIsSubscribed(true)
      setEmail("")
      setTimeout(() => setIsSubscribed(false), 3000)
    }
  }

  return (
    <footer className="py-12 px-4 bg-black text-white">
      <div className="max-w-7xl mx-auto">
        {/* Newsletter Section */}
        <div className="mb-8 pb-8 border-b border-white/10">
          <div className="max-w-md mx-auto text-center">
            <h3 className="text-xl font-bold mb-2">Haberlerden Haberdar Ol</h3>
            <p className="text-sm text-gray-400 mb-4">
              Yeni ürünler ve özel kampanyalardan ilk sen haberdar ol.
            </p>
            {isSubscribed ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-600 text-white px-4 py-2 rounded-none text-sm font-semibold"
              >
                ✓ Abonelik başarılı!
              </motion.div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
                <Input
                  type="email"
                  placeholder="E-posta adresiniz"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 bg-white/10 border-white/20 text-white placeholder:text-gray-400 rounded-none focus:border-[#FACC15]"
                  required
                />
                <Button
                  type="submit"
                  className="bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none font-bold px-6"
                >
                  <Mail className="w-4 h-4" />
                </Button>
              </form>
            )}
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-xl font-semibold">hepinizeyeteriz</div>
            <div className="flex items-center gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-white/10 text-center text-sm text-gray-400">
            © {new Date().getFullYear()} hepinizeyeteriz. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  )
}






