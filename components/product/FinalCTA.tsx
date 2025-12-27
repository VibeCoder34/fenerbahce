"use client"

import { Button } from "@/components/ui/button"

export default function FinalCTA() {
  return (
    <section className="bg-[#0A1A2F] py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
          Tribünün Gücü, Senin Tarafın
        </h2>
        <p className="text-lg md:text-xl text-white/90 leading-relaxed max-w-2xl mx-auto">
          Fenerbahçe'nin gururunu taşı. #hepinizeyeteriz mesajıyla birlikte, 
          takımımıza olan bağlılığımızı her yerde göster.
        </p>
        <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-2xl mx-auto">
          Premium kalitede, rahat ve stil sahibi. Sadece bir sweatshirt değil, 
          bir duruş, bir kimlik.
        </p>
        <div className="pt-4">
          <Button
            size="lg"
            className="bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 text-lg px-12 py-6 font-bold rounded-none shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Sepete Ekle - ₺899
          </Button>
        </div>
      </div>
    </section>
  )
}


