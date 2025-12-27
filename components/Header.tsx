"use client"

import Link from "next/link"
import { useCart } from "@/contexts/CartContext"
import { useWishlist } from "@/contexts/WishlistContext"
import { ShoppingBag, Heart, User } from "lucide-react"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"

export default function Header() {
  const { state } = useCart()
  const { items: wishlistItems } = useWishlist()
  const pathname = usePathname()
  const itemCount = state.items.reduce((sum, item) => sum + item.quantity, 0)
  const wishlistCount = wishlistItems.length

  // Don't show header on checkout and order-success pages
  if (pathname === "/checkout" || pathname === "/order-success") {
    return null
  }

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="text-xl md:text-2xl font-bold text-[#0A1A2F]"
            >
              hepinizeyeteriz
            </motion.div>
          </Link>

          {/* Right Side Icons */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Wishlist Icon */}
            <Link href="/wishlist">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2 text-[#0A1A2F] hover:text-[#0A1A2F]/80 transition-colors"
                aria-label="Favoriler"
              >
                <Heart className="w-6 h-6 md:w-7 md:h-7" />
                {wishlistCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-[#FACC15] text-[#0A1A2F] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white"
                  >
                    {wishlistCount > 9 ? "9+" : wishlistCount}
                  </motion.span>
                )}
              </motion.button>
            </Link>

            {/* User Account Icon */}
            <Link href="/account">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 text-[#0A1A2F] hover:text-[#0A1A2F]/80 transition-colors"
                aria-label="Hesabım"
              >
                <User className="w-6 h-6 md:w-7 md:h-7" />
              </motion.button>
            </Link>

            {/* Cart Icon */}
            <Link href="/cart">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2 text-[#0A1A2F] hover:text-[#0A1A2F]/80 transition-colors"
                aria-label="Sepet"
              >
                <ShoppingBag className="w-6 h-6 md:w-7 md:h-7" />
                {itemCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute -top-1 -right-1 bg-[#FACC15] text-[#0A1A2F] text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white"
                  >
                    {itemCount > 9 ? "9+" : itemCount}
                  </motion.span>
                )}
              </motion.button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

