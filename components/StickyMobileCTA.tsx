"use client"

import { Button } from "@/components/ui/button"

export default function StickyMobileCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-50 md:hidden shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center gap-4">
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-600 mb-1">Price</p>
          <p className="text-xl font-bold text-black">₺899</p>
        </div>
        <Button
          size="lg"
          className="bg-black text-white hover:bg-gray-900 text-base px-6 py-6 rounded-none flex-1 min-w-0"
        >
          Satın Al
        </Button>
      </div>
    </div>
  )
}

