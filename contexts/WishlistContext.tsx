"use client"

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react"

export interface WishlistItem {
  id: string
  name: string
  price: number
  image: string
  size: string
  color: string
}

interface WishlistContextType {
  items: WishlistItem[]
  addItem: (item: WishlistItem) => void
  removeItem: (id: string) => void
  isInWishlist: (id: string) => boolean
  toggleItem: (item: WishlistItem) => void
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

const WISHLIST_STORAGE_KEY = "hepinizeyeteriz_wishlist"

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<WishlistItem[]>([])

  // Load wishlist from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY)
        if (savedWishlist) {
          setItems(JSON.parse(savedWishlist))
        }
      } catch (error) {
        console.error("Failed to load wishlist from localStorage:", error)
      }
    }
  }, [])

  // Save wishlist to localStorage whenever items change
  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items))
      } catch (error) {
        console.error("Failed to save wishlist to localStorage:", error)
      }
    }
  }, [items])

  const addItem = (item: WishlistItem) => {
    setItems((prev) => {
      const exists = prev.some(
        (i) => i.id === item.id && i.size === item.size && i.color === item.color
      )
      if (exists) return prev
      return [...prev, item]
    })
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  const isInWishlist = (id: string) => {
    return items.some((item) => item.id === id)
  }

  const toggleItem = (item: WishlistItem) => {
    const exists = items.some(
      (i) => i.id === item.id && i.size === item.size && i.color === item.color
    )
    if (exists) {
      removeItem(item.id)
    } else {
      addItem(item)
    }
  }

  return (
    <WishlistContext.Provider value={{ items, addItem, removeItem, isInWishlist, toggleItem }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error("useWishlist must be used within a WishlistProvider")
  }
  return context
}

