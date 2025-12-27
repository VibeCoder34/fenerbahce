import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Mail, Instagram, Twitter } from "lucide-react"
import Footer from "@/components/Footer"

export default function ContactPage() {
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

          {/* Header */}
          <div className="mb-12 text-center">
            <h1 className="text-3xl md:text-4xl font-bold text-[#0A1A2F] mb-4">
              İletişim
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Sorularınız, önerileriniz veya destek talepleriniz için bizimle iletişime geçin. 
              Size en kısa sürede dönüş yapacağız.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            {/* Email */}
            <Card className="border-2 border-gray-200 rounded-none">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-[#FACC15] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-8 h-8 text-[#0A1A2F]" />
                </div>
                <h3 className="text-xl font-bold text-[#0A1A2F] mb-2">
                  E-posta
                </h3>
                <a
                  href="mailto:info@hepinizeyeteriz.com"
                  className="text-[#0A1A2F] hover:underline"
                >
                  info@hepinizeyeteriz.com
                </a>
              </CardContent>
            </Card>

            {/* Instagram */}
            <Card className="border-2 border-gray-200 rounded-none">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 bg-[#FACC15] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Instagram className="w-8 h-8 text-[#0A1A2F]" />
                </div>
                <h3 className="text-xl font-bold text-[#0A1A2F] mb-2">
                  Instagram
                </h3>
                <a
                  href="https://instagram.com/hepinizeyeteriz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0A1A2F] hover:underline"
                >
                  @hepinizeyeteriz
                </a>
              </CardContent>
            </Card>
          </div>

          {/* Brand Message */}
          <Card className="border-2 border-[#0A1A2F] rounded-none bg-[#0A1A2F] text-white">
            <CardContent className="p-8 text-center">
              <div className="mb-4">
                <span className="inline-block px-4 py-2 bg-[#FACC15] text-[#0A1A2F] text-sm font-bold tracking-wide">
                  #hepinizeyeteriz
                </span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">
                Bir Renk Değil. Bir Duruş.
              </h2>
              <p className="text-lg text-white/90 max-w-2xl mx-auto">
                hepinizeyeteriz olarak, sadece bir kıyafet değil, bir duruş sunuyoruz. 
                Fenerbahçe ruhunu taşıyan herkesi aramızda görmekten mutluluk duyuyoruz.
              </p>
            </CardContent>
          </Card>

          {/* Additional Links */}
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="text-center space-y-4">
              <p className="text-gray-600">
                Daha fazla bilgi için:
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link
                  href="/privacy-policy"
                  className="text-[#0A1A2F] underline hover:no-underline text-sm"
                >
                  Gizlilik Politikası
                </Link>
                <span className="text-gray-400">•</span>
                <Link
                  href="/terms-and-conditions"
                  className="text-[#0A1A2F] underline hover:no-underline text-sm"
                >
                  Kullanım Şartları
                </Link>
                <span className="text-gray-400">•</span>
                <Link
                  href="/distance-sales-agreement"
                  className="text-[#0A1A2F] underline hover:no-underline text-sm"
                >
                  Mesafeli Satış Sözleşmesi
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}

