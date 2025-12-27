import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Footer from "@/components/Footer"

export default function PrivacyPolicyPage() {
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
                Gizlilik Politikası
              </h1>
              <p className="text-gray-600">
                Son güncelleme: {new Date().toLocaleDateString("tr-TR", { year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>

            <div className="prose prose-lg max-w-none space-y-6 text-gray-700">
              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  1. Genel Bilgiler
                </h2>
                <p>
                  hepinizeyeteriz olarak, kişisel verilerinizin korunmasına büyük önem veriyoruz. 
                  Bu Gizlilik Politikası, web sitemizi kullanırken topladığımız bilgileri 
                  nasıl topladığımızı, kullandığımızı ve koruduğumuzu açıklamaktadır.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  2. Toplanan Bilgiler
                </h2>
                <p className="mb-3">Siparişlerinizi işlemek için aşağıdaki bilgileri topluyoruz:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Ad, soyad ve iletişim bilgileri</li>
                  <li>E-posta adresi ve telefon numarası</li>
                  <li>Teslimat adresi</li>
                  <li>Ödeme bilgileri (işleme alınır, saklanmaz)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  3. Bilgilerin Kullanımı
                </h2>
                <p className="mb-3">Toplanan bilgiler aşağıdaki amaçlarla kullanılmaktadır:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Siparişlerinizi işlemek ve teslim etmek</li>
                  <li>Müşteri hizmetleri sağlamak</li>
                  <li>Yasal yükümlülüklerimizi yerine getirmek</li>
                  <li>İyileştirmeler yapmak için analiz yapmak</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  4. Veri Güvenliği
                </h2>
                <p>
                  Kişisel verilerinizin güvenliğini sağlamak için endüstri standardı 
                  güvenlik önlemleri kullanıyoruz. Verileriniz şifrelenmiş bağlantılar 
                  üzerinden iletilir ve güvenli sunucularda saklanır.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  5. Çerezler
                </h2>
                <p>
                  Web sitemiz, kullanıcı deneyimini iyileştirmek için çerezler kullanmaktadır. 
                  Tarayıcı ayarlarınızdan çerezleri yönetebilirsiniz.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  6. Haklarınız
                </h2>
                <p className="mb-3">KVKK kapsamında aşağıdaki haklara sahipsiniz:</p>
                <ul className="list-disc pl-6 space-y-2">
                  <li>Kişisel verilerinize erişim</li>
                  <li>Düzeltme talep etme</li>
                  <li>Silme talep etme</li>
                  <li>İtiraz etme</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-[#0A1A2F] mb-4">
                  7. İletişim
                </h2>
                <p>
                  Gizlilik politikamız hakkında sorularınız için lütfen{" "}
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

