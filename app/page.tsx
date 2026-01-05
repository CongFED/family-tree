import Hero from "@/components/sections/hero"
import FamilyTree from "@/components/sections/family-tree"
import Services from "@/components/sections/services"
import FamilyStories from "@/components/sections/family-stories"
import CTA from "@/components/sections/cta"
import Footer from "@/components/sections/footer"

export const metadata = {
  title: "Gia Phả - Kết Nối Lịch Sử Gia Đình Của Bạn | GiaPhaDotCom",
  description:
    "Khám phá và bảo tồn lịch sử gia đình với nền tảng gia phả kỹ thuật số tiên tiến. Theo dõi dòng tộc, chia sẻ câu chuyện gia đình, và kết nối với những người thân yêu.",
  keywords: "gia phả, lịch sử gia đình, cây gia phả, kết nối gia đình, di sản gia đình",
  authors: [{ name: "GiaPhaDotCom" }],
  creator: "GiaPhaDotCom",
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
      },
    ],
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <FamilyTree />
      <Services />
      <FamilyStories />
      <CTA />
      <Footer />
    </main>
  )
}
