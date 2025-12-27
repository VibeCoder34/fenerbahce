import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

export default function ProductDetails() {
  return (
    <section className="py-20 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="border-black/10 rounded-none shadow-none">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Fabric</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base text-gray-700">
                100% Premium Cotton
                <br />
                Soft, breathable, durable
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-black/10 rounded-none shadow-none">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Fit</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base text-gray-700">
                Oversize, Unisex
                <br />
                Relaxed silhouette
              </CardDescription>
            </CardContent>
          </Card>

          <Card className="border-black/10 rounded-none shadow-none">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Production</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base text-gray-700">
                Made in Turkey
                <br />
                Ethical manufacturing
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}






