"use client"

import Image from "next/image"

export default function LifestyleSection() {
  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Lifestyle Image */}
        <div className="relative w-full aspect-[16/10] mb-8 md:mb-12">
          <Image
            src="/images/img2.png"
            alt="Essential Sweatshirt Lifestyle"
            fill
            className="object-cover"
            quality={90}
            sizes="100vw"
          />
        </div>

        {/* Copy Section */}
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1A2F]">
            Bir Renk Değil,
            <br />
            <span className="text-[#FACC15]">Bir Duruş</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mx-auto">
            Fenerbahçe'nin gücünü taşıyan bu sweatshirt, sadece bir kıyafet değil, 
            bir kimlik ifadesidir. Tribünde, sokakta, her yerde yan yana duruşumuzun simgesi.
          </p>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto">
            <span className="text-[#FACC15] font-semibold">#hepinizeyeteriz</span> mesajıyla birlikte, takımımıza olan bağlılığımızı 
            gururla taşıyoruz. Premium kalitede, rahat ve stil sahibi.
          </p>
        </div>
      </div>
    </section>
  )
}


