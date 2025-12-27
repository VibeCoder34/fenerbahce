"use client"

import { Shield, Truck, HeadphonesIcon, Clock } from "lucide-react"

export default function TrustSection() {
  const trustItems = [
    {
      icon: <Truck className="w-6 h-6" />,
      title: "Ücretsiz Kargo",
      description: "Türkiye içi tüm siparişlerde ücretsiz kargo",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "14 Gün İade",
      description: "Memnun kalmazsanız 14 gün içinde iade edebilirsiniz",
    },
    {
      icon: <HeadphonesIcon className="w-6 h-6" />,
      title: "7/24 Destek",
      description: "Müşteri hizmetlerimiz her zaman yanınızda",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Hızlı Teslimat",
      description: "2-3 iş günü içinde kapınızda",
    },
  ]

  const paymentMethods = [
    "Visa",
    "Mastercard",
    "Troy",
    "PayPal",
    "Kapıda Ödeme",
  ]

  return (
    <section className="bg-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Trust Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {trustItems.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg border border-gray-200 text-center space-y-3 hover:border-[#FACC15] transition-colors duration-300"
            >
              <div className="flex justify-center text-[#0A1A2F]">
                {item.icon}
              </div>
              <h3 className="font-semibold text-[#0A1A2F]">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        {/* Payment Methods */}
        <div className="text-center space-y-4">
          <h3 className="text-lg font-semibold text-[#0A1A2F] mb-4">
            Güvenli Ödeme Yöntemleri
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {paymentMethods.map((method, index) => (
              <div
                key={index}
                className="px-4 py-2 bg-white border border-gray-200 rounded text-sm font-medium text-gray-700"
              >
                {method}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}


