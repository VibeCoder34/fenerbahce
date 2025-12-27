"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import SizeChart from "./SizeChart"

export default function ProductTabs() {
  return (
    <div className="w-full">
      <Tabs defaultValue="description" className="w-full">
        <TabsList className="w-full justify-start bg-transparent border-b border-gray-200 rounded-none h-auto p-0 gap-8">
          <TabsTrigger
            value="description"
            className="px-0 py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent"
          >
            Description
          </TabsTrigger>
          <TabsTrigger
            value="fabric"
            className="px-0 py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent"
          >
            Fabric & Fit
          </TabsTrigger>
          <TabsTrigger
            value="shipping"
            className="px-0 py-4 rounded-none border-b-2 border-transparent data-[state=active]:border-black data-[state=active]:bg-transparent"
          >
            Shipping & Returns
          </TabsTrigger>
        </TabsList>

        <TabsContent value="description" className="mt-8">
          <div className="prose prose-sm max-w-none">
            <p className="text-base text-gray-700 leading-relaxed mb-4">
              The Essential Oversize Sweatshirt is crafted from premium 100% cotton
              for ultimate comfort and durability. Designed with a minimal aesthetic,
              this unisex piece features an oversized fit that works for everyone.
            </p>
            <p className="text-base text-gray-700 leading-relaxed">
              Made in Turkey with ethical manufacturing practices, this sweatshirt
              represents our commitment to quality and sustainability. Perfect for
              everyday wear, it combines style and comfort in one essential piece.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="fabric" className="mt-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-black mb-2">Fabric</h3>
              <p className="text-base text-gray-700">
                100% Premium Cotton
                <br />
                Soft, breathable, and durable
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-black mb-2">Fit</h3>
              <p className="text-base text-gray-700">
                Oversize, Unisex
                <br />
                Relaxed silhouette for comfort
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-black mb-2">Production</h3>
              <p className="text-base text-gray-700">
                Made in Turkey
                <br />
                Ethical manufacturing standards
              </p>
            </div>
            <div id="size-chart">
              <SizeChart />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="shipping" className="mt-8">
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-black mb-2">Shipping</h3>
              <p className="text-base text-gray-700 mb-2">
                Free shipping within Turkey
              </p>
              <p className="text-sm text-gray-600">
                Orders are processed within 1–2 business days and delivered within
                2–3 business days via standard shipping.
              </p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-black mb-2">Returns</h3>
              <p className="text-base text-gray-700 mb-2">
                14-day return policy
              </p>
              <p className="text-sm text-gray-600">
                Items must be unworn, unwashed, and in original packaging with tags
                attached. Return shipping costs are the responsibility of the customer.
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

