import { Shield, Truck, RotateCcw } from "lucide-react"

export default function TrustStrip() {
  const trustItems = [
    {
      icon: Shield,
      text: "Güvenli Ödeme",
      description: "SSL ile korumalı"
    },
    {
      icon: Truck,
      text: "Hızlı Kargo",
      description: "2-3 iş gününde teslimat"
    },
    {
      icon: RotateCcw,
      text: "Kolay İade",
      description: "14 gün içinde iade"
    }
  ]

  return (
    <section className="bg-white border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {trustItems.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={index}
                className="flex items-center justify-center sm:justify-start gap-4 text-center sm:text-left"
              >
                <div className="flex-shrink-0 w-12 h-12 bg-[#0A1A2F]/5 rounded-full flex items-center justify-center">
                  <Icon className="w-6 h-6 text-[#0A1A2F]" />
                </div>
                <div>
                  <p className="font-semibold text-[#0A1A2F] text-sm sm:text-base">
                    {item.text}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                    {item.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

