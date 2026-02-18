import type { Metadata, Viewport } from "next"
import { Inter, Playfair_Display } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
})

const playfair = Playfair_Display({
  subsets: ["latin", "latin-ext"],
  variable: "--font-playfair",
  weight: ["600", "700"],
})

export const metadata: Metadata = {
  title: "LimfoTerapia - Gabinet Terapii Przeciwobrzekowej | Ewelina Rabiej",
  description:
    "Profesjonalna terapia przeciwobrzekowa w Warszawie. Drenaz limfatyczny, kompresjoterapia, taping limfatyczny. Gabinet Eweliny Rabiej - certyfikowany terapeuta.",
  keywords: [
    "limfoterapia",
    "drenaz limfatyczny",
    "terapia przeciwobrzekowa",
    "kompresjoterapia",
    "fizjoterapia",
    "Warszawa",
    "Ewelina Rabiej",
  ],
  openGraph: {
    title: "LimfoTerapia - Gabinet Terapii Przeciwobrzekowej",
    description:
      "Profesjonalna terapia przeciwobrzekowa, ktora przywraca lekkosc i poprawia jakosc zycia.",
    type: "website",
    locale: "pl_PL",
  },
}

export const viewport: Viewport = {
  themeColor: "#059669",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="pl" className={`${inter.variable} ${playfair.variable}`}>
      <body className="overflow-x-hidden">{children}</body>
    </html>
  )
}
