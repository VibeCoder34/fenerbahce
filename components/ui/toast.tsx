"use client"

import { useEffect } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { CheckCircle2, X, ShoppingBag } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ToastProps {
  message: string
  isVisible: boolean
  onClose: () => void
  duration?: number
  showCartButton?: boolean
}

export function Toast({ message, isVisible, onClose, duration = 3000, showCartButton = false }: ToastProps) {
  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        onClose()
      }, duration)
      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -20, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed top-20 md:top-24 right-4 z-50 bg-white border-2 border-[#0A1A2F] shadow-lg rounded-none px-4 py-3 min-w-[280px] max-w-md"
        >
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
            <p className="text-sm font-semibold text-[#0A1A2F] flex-1">{message}</p>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-[#0A1A2F] transition-colors"
              aria-label="Kapat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          {showCartButton && (
            <Link href="/cart" onClick={onClose}>
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  size="sm"
                  className="w-full bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none text-xs font-bold"
                >
                  <ShoppingBag className="w-3 h-3 mr-2" />
                  Sepete Git
                </Button>
              </motion.div>
            </Link>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}

