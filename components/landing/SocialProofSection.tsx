"use client"

import { motion } from "framer-motion"
import { Star } from "lucide-react"

export default function SocialProofSection() {
  const stats = [
    { number: "5,000+", label: "Mutlu Müşteri" },
    { number: "4.9", label: "Ortalama Puan" },
    { number: "2,500+", label: "5 Yıldız Değerlendirme" }
  ]

  const testimonials = [
    {
      text: "Kalitesi gerçekten çok iyi. Hem rahat hem de şık. Fenerbahçe ruhunu yansıtıyor.",
      author: "Mehmet K.",
      rating: 5
    },
    {
      text: "Kargo hızlıydı, ürün beklentilerimi aştı. Kesinlikle tavsiye ederim!",
      author: "Ayşe D.",
      rating: 5
    }
  ]

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0A1A2F] mb-4">
            Binlerce Fenerbahçeli Tercih Etti
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-12 mt-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0A1A2F] mb-2">
                  {stat.number}
                </div>
                <div className="text-sm sm:text-base text-gray-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="bg-gray-50 p-6 sm:p-8 border-l-4 border-[#FACC15]"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-5 h-5 fill-[#FACC15] text-[#FACC15]"
                  />
                ))}
              </div>
              {/* Quote */}
              <p className="text-gray-700 text-base sm:text-lg mb-4 italic">
                "{testimonial.text}"
              </p>
              {/* Author */}
              <p className="text-sm text-gray-600 font-semibold">
                — {testimonial.author}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

