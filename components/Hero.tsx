import { Button } from "@/components/ui/button"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 bg-white">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-black">
          Essential Oversize Sweatshirt
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 font-light">
          Premium cotton. Minimal design.
        </p>
        <div className="text-3xl md:text-4xl font-semibold text-black pt-4">
          ₺899
        </div>
        <div className="pt-8">
          <a
            href="https://wa.me/905551234567"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              size="lg"
              className="bg-black text-white hover:bg-gray-800 text-lg px-8 py-6 rounded-none"
            >
              Sipariş İçin WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </section>
  )
}

