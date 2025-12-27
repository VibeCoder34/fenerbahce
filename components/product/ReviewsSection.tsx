"use client"

import { Star } from "lucide-react"

export default function ReviewsSection() {
  const averageRating = 4.8
  const totalReviews = 127

  const reviews = [
    {
      name: "Mehmet K.",
      rating: 5,
      date: "2 gün önce",
      comment:
        "Harika bir ürün! Kumaşı çok kaliteli, baskı çok net. Fenerbahçe ruhunu taşıyor. Kesinlikle tavsiye ederim.",
      verified: true,
    },
    {
      name: "Ayşe D.",
      rating: 5,
      date: "1 hafta önce",
      comment:
        "Oversize kesim tam istediğim gibi. Rahat ve şık. #hepinizeyeteriz yazısı çok güzel duruyor. Çok memnun kaldım!",
      verified: true,
    },
    {
      name: "Can Y.",
      rating: 4,
      date: "2 hafta önce",
      comment:
        "Güzel bir sweatshirt, kaliteli görünüyor. Biraz daha büyük gelebilir ama genel olarak beğendim.",
      verified: false,
    },
  ]

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < rating
            ? "fill-[#FACC15] text-[#FACC15]"
            : "fill-gray-300 text-gray-300"
        }`}
      />
    ))
  }

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Review Summary */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="flex items-center gap-1">
              {renderStars(Math.floor(averageRating))}
            </div>
            <span className="text-3xl font-bold text-[#0A1A2F]">
              {averageRating}
            </span>
          </div>
          <p className="text-gray-600">
            <strong className="text-[#0A1A2F]">{totalReviews}</strong> değerlendirme
          </p>
        </div>

        {/* Reviews List */}
        <div className="space-y-8">
          {reviews.map((review, index) => (
            <div
              key={index}
              className="border-b border-gray-200 pb-8 last:border-0 last:pb-0"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold text-[#0A1A2F]">
                      {review.name}
                    </span>
                    {review.verified && (
                      <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">
                        Doğrulanmış Alıcı
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5">
                      {renderStars(review.rating)}
                    </div>
                    <span className="text-sm text-gray-500">{review.date}</span>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 leading-relaxed mt-3">
                {review.comment}
              </p>
            </div>
          ))}
        </div>

        {/* View All Reviews Button */}
        <div className="text-center mt-12">
          <button className="text-[#0A1A2F] font-semibold underline hover:no-underline">
            Tüm Değerlendirmeleri Gör ({totalReviews})
          </button>
        </div>
      </div>
    </section>
  )
}


