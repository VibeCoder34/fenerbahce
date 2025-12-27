import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Footer from "@/components/Footer"

export default function DistanceSalesAgreementPage() {
  return (
    <>
      <main className="min-h-screen bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
          {/* Back Button */}
          <Link href="/">
            <Button
              variant="ghost"
              className="mb-8 text-[#0A1A2F] hover:text-[#0A1A2F] hover:bg-gray-100"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Ana Sayfaya Dön
            </Button>
          </Link>

          {/* Content */}
          <div className="space-y-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[#0A1A2F] mb-4">
                Mesafeli Satış Sözleşmesi
              </h1>
              <p className="text-gray-600">
                Son güncelleme: {new Date().toLocaleDateString("tr-TR", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  1. Taraflar
                </h2>
                <p className="mb-3">
                  Bu sözleşme, aşağıdaki taraflar arasında aşağıdaki şartlarla imzalanmıştır:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li><strong>Satıcı:</strong> hepinizeyeteriz</li>
                  <li><strong>Alıcı:</strong> Web sitesinden sipariş veren müşteri</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  2. Konu
                </h2>
                <p>
                  Bu sözleşmenin konusu, alıcının satıcıdan satın aldığı ürünlerin 
                  satışı ve teslimi ile ilgili hak ve yükümlülüklerin belirlenmesidir.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  3. Ürün Bilgileri
                </h2>
                <p className="mb-3">Ürün özellikleri ve fiyatları:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Ürün adı, özellikleri ve fiyatı sipariş sayfasında belirtilmiştir</li>
                  <li>Fiyatlar KDV dahildir</li>
                  <li>Ürün görselleri temsilidir, renk tonları ekrandan farklılık gösterebilir</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  4. Ödeme
                </h2>
                <p className="mb-3">Ödeme koşulları:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Ödeme, kredi kartı veya kapıda ödeme ile yapılabilir</li>
                  <li>Ödeme onayından sonra sipariş işleme alınır</li>
                  <li>Kapıda ödeme seçeneğinde ek ücret alınmaz</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  5. Teslimat
                </h2>
                <p className="mb-3">Teslimat koşulları:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Teslimat adresi, sipariş sırasında belirtilen adrestir</li>
                  <li>Teslimat süresi 3-7 iş günüdür</li>
                  <li>Kargo ücreti Türkiye içi ücretsizdir</li>
                  <li>Teslimat sırasında ürün kontrol edilmelidir</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  6. Cayma Hakkı
                </h2>
                <p className="mb-3">
                  Mesafeli satışlar yönetmeliği uyarınca, 14 gün içinde cayma hakkınız bulunmaktadır:
                </p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Cayma süresi, ürünün teslim alındığı tarihten itibaren başlar</li>
                  <li>Cayma bildirimi yazılı olarak yapılmalıdır</li>
                  <li>Ürün orijinal ambalajında ve etiketli olmalıdır</li>
                  <li>Kullanılmamış ve yıkanmamış olmalıdır</li>
                  <li>İade kargo ücreti müşteriye aittir</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  7. İade İşlemleri
                </h2>
                <p className="mb-3">İade süreci:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>İade talebi{" "}
                    <Link href="/contact" className="text-[#0A1A2F] underline hover:no-underline">
                      iletişim sayfamızdan
                    </Link>{" "}
                    yapılmalıdır
                  </li>
                  <li>Ürün, belirtilen adrese gönderilmelidir</li>
                  <li>İade onayından sonra ödeme 14 iş günü içinde iade edilir</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  8. Garanti ve Sorumluluk
                </h2>
                <p>
                  Ürünler, Tüketicinin Korunması Hakkında Kanun kapsamında garanti altındadır. 
                  Üretim hatası durumunda ücretsiz değişim veya iade yapılır.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  9. Uyuşmazlıkların Çözümü
                </h2>
                <p>
                  Bu sözleşmeden kaynaklanan uyuşmazlıklar, Türkiye Cumhuriyeti yasalarına 
                  tabidir ve İstanbul mahkemeleri yetkilidir.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  10. İletişim
                </h2>
                <p>
                  Sorularınız için lütfen{" "}
                  <Link href="/contact" className="text-[#0A1A2F] underline hover:no-underline">
                    iletişim sayfamızdan
                  </Link>{" "}
                  bizimle iletişime geçin.
                </p>
              </section>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

