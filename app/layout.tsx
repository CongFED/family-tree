import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Navbar from "@/components/navbar"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Gia Phả - Kết Nối Lịch Sử Gia Đình Của Bạn | GiaPhaDotCom",
  description:
    "Khám phá và bảo tồn lịch sử gia đình với nền tảng gia phả kỹ thuật số tiên tiến. Theo dõi dòng tộc, chia sẻ câu chuyện gia đình, và kết nối với những người thân yêu.",
  generator: "v0.app",
  keywords: "gia phả, lịch sử gia đình, cây gia phả, kết nối gia đình, di sản gia đình",
  creator: "GiaPhaDotCom",
  metadataBase: new URL("https://giaphadotcom.com"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: "https://giaphadotcom.com",
    siteName: "Gia Phả",
    title: "Gia Phả - Kết Nối Lịch Sử Gia Đình Của Bạn",
    description: "Khám phá và bảo tồn lịch sử gia đình với nền tảng gia phả kỹ thuật số tiên tiến.",
    images: [
      {
        url: "https://giaphadotcom.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Gia Phả - Kết Nối Lịch Sử Gia Đình",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gia Phả - Kết Nối Lịch Sử Gia Đình Của Bạn",
    description: "Khám phá và bảo tồn lịch sử gia đình với công nghệ cây gia phả hiện đại.",
    images: ["https://giaphadotcom.com/og-image.jpg"],
  },
}

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: true,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafafa" },
    { media: "(prefers-color-scheme: dark)", color: "#1a1a1a" },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="vi">
      <head>
        <link rel="alternate" hrefLang="vi" href="https://giaphadotcom.com/vi" />
        <link rel="alternate" hrefLang="x-default" href="https://giaphadotcom.com" />
      </head>
      <body className={`font-sans antialiased`}>
        <Navbar />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
