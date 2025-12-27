import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/contexts/CartContext";
import { WishlistProvider } from "@/contexts/WishlistContext";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "hepinizeyeteriz - Bir renk değil. Bir duruş.",
  description: "Renklerden fazlası. Sessiz ama belli. #hepinizeyeteriz",
  keywords: "hepinizeyeteriz, fenerbahce, sweatshirt, premium fashion, minimal design",
  openGraph: {
    title: "hepinizeyeteriz - Bir renk değil. Bir duruş.",
    description: "Renklerden fazlası. #hepinizeyeteriz",
    type: "website",
    url: "https://hepinizeyeteriz.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "hepinizeyeteriz - Bir renk değil. Bir duruş.",
    description: "Renklerden fazlası. #hepinizeyeteriz",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased">
        <CartProvider>
          <WishlistProvider>
            <Header />
            {children}
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
