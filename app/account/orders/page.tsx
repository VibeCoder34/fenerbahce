"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Package, Truck, CheckCircle2 } from "lucide-react"
import { motion } from "framer-motion"
import Footer from "@/components/Footer"

// Mock order data
const mockOrders = [
  {
    id: "ORD-2024-001",
    date: "15 Ocak 2024",
    status: "Kargoda",
    statusColor: "text-blue-600",
    statusIcon: Truck,
    total: 899,
    items: [
      {
        name: "Essential Oversize Sweatshirt",
        image: "/images/img2.png",
        color: "Lacivert",
        size: "M",
        quantity: 1,
        price: 899,
      },
    ],
  },
  {
    id: "ORD-2024-002",
    date: "10 Ocak 2024",
    status: "Teslim Edildi",
    statusColor: "text-green-600",
    statusIcon: CheckCircle2,
    total: 899,
    items: [
      {
        name: "Essential Oversize Sweatshirt",
        image: "/images/img2.png",
        color: "Beyaz",
        size: "L",
        quantity: 1,
        price: 899,
      },
    ],
  },
]

export default function OrdersPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            <Link href="/account">
              <Button
                variant="ghost"
                className="mb-8 text-[#0A1A2F] hover:text-[#0A1A2F] hover:bg-gray-100"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Hesabıma Dön
              </Button>
            </Link>

            <h1 className="text-3xl md:text-4xl font-bold text-[#0A1A2F] mb-8">
              Siparişlerim
            </h1>

            {mockOrders.length === 0 ? (
              <Card className="border-2 border-gray-200 rounded-none">
                <CardContent className="p-12 text-center">
                  <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h2 className="text-xl font-bold text-[#0A1A2F] mb-2">
                    Henüz siparişiniz yok
                  </h2>
                  <p className="text-gray-600 mb-6">
                    İlk siparişinizi vermek için ürünlerimizi inceleyin.
                  </p>
                  <Link href="/product">
                    <Button className="bg-[#FACC15] text-[#0A1A2F] hover:bg-[#FACC15]/90 rounded-none font-bold">
                      Ürünleri İncele
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-6">
                {mockOrders.map((order, index) => {
                  const StatusIcon = order.statusIcon
                  return (
                    <motion.div
                      key={order.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="border-2 border-gray-200 rounded-none">
                        <CardContent className="p-6">
                          {/* Order Header */}
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 pb-6 border-b border-gray-200">
                            <div>
                              <h3 className="text-lg font-bold text-[#0A1A2F] mb-1">
                                Sipariş #{order.id}
                              </h3>
                              <p className="text-sm text-gray-600">{order.date}</p>
                            </div>
                            <div className="flex items-center gap-2 mt-2 sm:mt-0">
                              <StatusIcon className={`w-5 h-5 ${order.statusColor}`} />
                              <span className={`font-semibold ${order.statusColor}`}>
                                {order.status}
                              </span>
                            </div>
                          </div>

                          {/* Order Items */}
                          <div className="space-y-4 mb-6">
                            {order.items.map((item, itemIndex) => (
                              <div
                                key={itemIndex}
                                className="flex gap-4 pb-4 border-b border-gray-100 last:border-0"
                              >
                                <div className="relative w-20 h-20 bg-gray-50 flex-shrink-0">
                                  <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    className="object-cover"
                                    sizes="80px"
                                  />
                                </div>
                                <div className="flex-1">
                                  <h4 className="font-semibold text-[#0A1A2F] mb-1">
                                    {item.name}
                                  </h4>
                                  <p className="text-sm text-gray-600 mb-2">
                                    {item.color} • {item.size} • Adet: {item.quantity}
                                  </p>
                                  <p className="text-lg font-bold text-[#0A1A2F]">
                                    ₺{item.price.toLocaleString("tr-TR")}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Order Footer */}
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pt-4 border-t border-gray-200">
                            <div>
                              <span className="text-sm text-gray-600">Toplam: </span>
                              <span className="text-xl font-bold text-[#0A1A2F]">
                                ₺{order.total.toLocaleString("tr-TR")}
                              </span>
                            </div>
                            <div className="flex gap-2">
                              <Button
                                variant="outline"
                                className="border-2 border-[#0A1A2F] text-[#0A1A2F] hover:bg-[#0A1A2F] hover:text-white rounded-none"
                              >
                                Detayları Görüntüle
                              </Button>
                              {order.status === "Teslim Edildi" && (
                                <Link href="/returns">
                                  <Button
                                    variant="outline"
                                    className="border-2 border-gray-300 text-gray-700 hover:bg-gray-50 rounded-none"
                                  >
                                    İade Talebi
                                  </Button>
                                </Link>
                              )}
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  )
}

