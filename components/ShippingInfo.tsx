import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Truck, RotateCcw } from "lucide-react"

export default function ShippingInfo() {
  return (
    <section className="py-20 px-4 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="border-black/10 rounded-none shadow-none bg-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <Truck className="w-6 h-6 text-black" />
                <CardTitle className="text-xl font-semibold">Shipping</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-base text-gray-700">
                Free shipping within Turkey
                <br />
                Delivery: 2–3 business days
              </p>
            </CardContent>
          </Card>

          <Card className="border-black/10 rounded-none shadow-none bg-white">
            <CardHeader>
              <div className="flex items-center gap-3">
                <RotateCcw className="w-6 h-6 text-black" />
                <CardTitle className="text-xl font-semibold">Returns</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-base text-gray-700">
                14-day return policy
                <br />
                Unworn items only
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}






