"use client"

export default function ProductDetails() {
  const details = [
    {
      title: "Kumaş Kalitesi",
      items: [
        "100% Premium Pamuk",
        "Yumuşak ve nefes alabilir",
        "Dayanıklı ve uzun ömürlü",
      ],
    },
    {
      title: "Kesim",
      items: [
        "Oversize fit",
        "Rahat ve konforlu silüet",
        "Unisex tasarım",
      ],
    },
    {
      title: "Baskı Yöntemi",
      items: [
        "Yüksek kaliteli dijital baskı",
        "Solmaya dayanıklı",
        "Yıkamaya uygun",
      ],
    },
    {
      title: "Yıkama Talimatları",
      items: [
        "30°C'de yıkayın",
        "Ters çevirerek yıkayın",
        "Ütülemeyin",
        "Bleach kullanmayın",
      ],
    },
    {
      title: "Üretim",
      items: [
        "Türkiye'de üretilmiştir",
        "Etik üretim standartları",
        "Kalite garantili",
      ],
    },
  ]

  return (
    <section className="bg-white py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0A1A2F] mb-12">
          Ürün Detayları
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {details.map((detail, index) => (
            <div key={index} className="space-y-3">
              <h3 className="text-lg font-semibold text-[#0A1A2F] mb-3">
                {detail.title}
              </h3>
              <ul className="space-y-2">
                {detail.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-start gap-2 text-gray-700">
                    <span className="text-[#FACC15] font-bold mt-1.5">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}


