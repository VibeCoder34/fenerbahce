import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Footer from "@/components/Footer"

export default function TermsAndConditionsPage() {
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
                Kullanım Şartları
              </h1>
              <p className="text-gray-600">
                Son güncelleme: {new Date().toLocaleDateString("tr-TR", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  1. Genel Hükümler
                </h2>
                <p>
                  Bu kullanım şartları, hepinizeyeteriz web sitesini kullanırken geçerlidir. 
                  Siteyi kullanarak bu şartları kabul etmiş sayılırsınız.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  2. Sipariş ve Ödeme
                </h2>
                <p className="mb-3">Siparişleriniz aşağıdaki koşullara tabidir:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Tüm fiyatlar Türk Lirası (₺) cinsindendir</li>
                  <li>Ödeme, sipariş onayından sonra alınır</li>
                  <li>Stok durumu değişiklik gösterebilir</li>
                  <li>Fiyatlar önceden haber verilmeksizin değiştirilebilir</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  3. Teslimat
                </h2>
                <p className="mb-3">Teslimat koşulları:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Türkiye içi ücretsiz kargo</li>
                  <li>Teslimat süresi 3-7 iş günü arasındadır</li>
                  <li>Adres bilgilerinin doğruluğu müşterinin sorumluluğundadır</li>
                  <li>Kargo firması tarafından teslim edilemeyen siparişler iade edilir</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  4. İade ve Değişim
                </h2>
                <p className="mb-3">İade koşulları:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>14 gün içinde iade hakkınız bulunmaktadır</li>
                  <li>Ürün orijinal ambalajında ve etiketli olmalıdır</li>
                  <li>Kullanılmamış ve yıkanmamış olmalıdır</li>
                  <li>İade kargo ücreti müşteriye aittir</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  5. Fikri Mülkiyet
                </h2>
                <p>
                  Web sitesindeki tüm içerik, tasarım ve markalar hepinizeyeteriz'a aittir. 
                  İzinsiz kullanım yasaktır.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  6. Sorumluluk Sınırlaması
                </h2>
                <p>
                  hepinizeyeteriz, web sitesi kullanımından kaynaklanan doğrudan veya dolaylı 
                  zararlardan sorumlu tutulamaz.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  7. Değişiklikler
                </h2>
                <p>
                  Bu kullanım şartları, önceden haber verilmeksizin değiştirilebilir. 
                  Değişiklikler web sitesinde yayınlandığı anda yürürlüğe girer.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  8. İletişim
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

