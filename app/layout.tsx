import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bir renk değil. Bir duruş.",
  description: "Renklerden fazlası. Sessiz ama belli.",
  keywords: "premium fashion, minimal design, understated, luxury, editorial",
  openGraph: {
    title: "Bir renk değil. Bir duruş.",
    description: "Renklerden fazlası.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bir renk değil. Bir duruş.",
    description: "Renklerden fazlası.",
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
        {children}
      </body>
    </html>
  );
}
