"use client"

import { motion } from "framer-motion"
import { 
  Shirt, 
  Scissors, 
  Printer, 
  Droplets, 
  Factory,
  Award,
  CheckCircle2,
  Sparkles
} from "lucide-react"

export default function ProductDetails() {
  const details = [
    {
      icon: Shirt,
      title: "Kumaş Kalitesi",
      description: "Premium kalitede, günlük kullanım için ideal",
      items: [
        "100% Premium Pamuk",
        "Yumuşak ve nefes alabilir dokuma",
        "Dayanıklı ve uzun ömürlü yapı",
        "Hipoalerjenik ve cilt dostu",
      ],
      color: "from-blue-50 to-blue-100",
      iconColor: "text-blue-600",
    },
    {
      icon: Scissors,
      title: "Kesim & Tasarım",
      description: "Modern ve rahat kesim, her bedene uygun",
      items: [
        "Oversize fit - Rahat giyim",
        "Konforlu ve şık silüet",
        "Unisex tasarım",
        "Günlük kullanıma uygun",
      ],
      color: "from-purple-50 to-purple-100",
      iconColor: "text-purple-600",
    },
    {
      icon: Printer,
      title: "Baskı Teknolojisi",
      description: "Yüksek kaliteli, dayanıklı baskı",
      items: [
        "Dijital baskı teknolojisi",
        "Solmaya dayanıklı mürekkep",
        "Yıkamaya uygun, renk koruması",
        "Net ve canlı görüntü kalitesi",
      ],
      color: "from-orange-50 to-orange-100",
      iconColor: "text-orange-600",
    },
    {
      icon: Droplets,
      title: "Bakım & Yıkama",
      description: "Kolay bakım, uzun ömür",
      items: [
        "30°C'de yıkayın",
        "Ters çevirerek yıkayın",
        "Düşük ısıda ütüleyin",
        "Bleach ve ağartıcı kullanmayın",
      ],
      color: "from-cyan-50 to-cyan-100",
      iconColor: "text-cyan-600",
    },
  ]

  const production = {
    icon: Factory,
    title: "Türkiye'de Üretilmiştir",
    subtitle: "Yerli Üretim, Global Kalite",
    description: "Bu ürün, Türkiye'nin önde gelen tekstil tesislerinde, etik üretim standartlarına uygun olarak üretilmiştir.",
    features: [
      {
        icon: Award,
        title: "Etik Üretim",
        text: "Adil çalışma koşulları ve sürdürülebilir üretim"
      },
      {
        icon: CheckCircle2,
        title: "Kalite Garantisi",
        text: "ISO standartlarında kalite kontrol süreçleri"
      },
      {
        icon: Sparkles,
        title: "Yerli Üretim",
        text: "Türkiye'de üretilmiş, yerli ekonomiye katkı"
      }
    ]
  }

  return (
    <section className="bg-gradient-to-b from-white to-gray-50 py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0A1A2F] mb-4">
            Ürün Detayları
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Premium kalitede, her detayı düşünülmüş tasarım
          </p>
        </motion.div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-20">
          {details.map((detail, index) => {
            const Icon = detail.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-lg border border-gray-200 p-6 lg:p-8 hover:shadow-xl transition-all duration-300 hover:border-[#FACC15]"
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${detail.color} mb-4`}>
                  <Icon className={`w-6 h-6 ${detail.iconColor}`} />
                </div>
                <h3 className="text-xl font-bold text-[#0A1A2F] mb-2">
                  {detail.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4">
                  {detail.description}
                </p>
                <ul className="space-y-3">
                  {detail.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#FACC15] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          })}
        </div>

        {/* Production Section - Special Highlight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-[#0A1A2F] to-[#0A1A2F]/90 rounded-2xl p-8 lg:p-12 text-white relative overflow-hidden"
        >
          {/* Decorative Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#FACC15]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#FACC15]/5 rounded-full blur-2xl"></div>
          
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row items-start lg:items-center gap-8 mb-8">
              <div className="flex-shrink-0">
                <div className="w-16 h-16 bg-[#FACC15] rounded-xl flex items-center justify-center">
                  <Factory className="w-8 h-8 text-[#0A1A2F]" />
                </div>
              </div>
              <div className="flex-1">
                <div className="inline-block px-3 py-1 bg-[#FACC15] text-[#0A1A2F] text-sm font-bold rounded-full mb-3">
                  {production.subtitle}
                </div>
                <h3 className="text-3xl md:text-4xl font-bold mb-3">
                  {production.title}
                </h3>
                <p className="text-lg text-white/90 max-w-2xl">
                  {production.description}
                </p>
              </div>
            </div>

            {/* Production Features */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
              {production.features.map((feature, index) => {
                const FeatureIcon = feature.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                    className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/20 transition-all duration-300"
                  >
                    <div className="w-12 h-12 bg-[#FACC15] rounded-lg flex items-center justify-center mb-4">
                      <FeatureIcon className="w-6 h-6 text-[#0A1A2F]" />
                    </div>
                    <h4 className="text-lg font-bold mb-2">{feature.title}</h4>
                    <p className="text-sm text-white/80">{feature.text}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}


