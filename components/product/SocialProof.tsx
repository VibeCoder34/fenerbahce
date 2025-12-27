"use client"

export default function SocialProof() {
  // Mock data for social proof
  const viewingCount = 23
  const soldCount = 47

  return (
    <section className="bg-gray-50 border-y border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-700">
          <div className="flex items-center gap-2">
            <span className="text-lg">🔥</span>
            <span>
              <strong className="font-semibold text-[#0A1A2F]">{viewingCount}</strong> kişi bu ürünü inceliyor
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">⚡</span>
            <span>
              Son 24 saatte <strong className="font-semibold text-[#FACC15]">{soldCount}</strong> adet satıldı
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}


