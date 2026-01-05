"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: "📸",
    title: "Thư Viện Ảnh Số",
    description: "Lưu trữ an toàn hàng ngàn bức ảnh gia đình với tính năng sắp xếp và ghi chú.",
  },
  {
    icon: "📖",
    title: "Câu Chuyện Gia Đình",
    description: "Ghi lại những khoảnh khắc đáng nhớ, di sản và truyền thuyết gia đình.",
  },
  {
    icon: "🔍",
    title: "Nghiên Cứu Di Truyền",
    description: "Khám phá gốc gác của bạn và tìm những người thân cách xa.",
  },
  {
    icon: "👥",
    title: "Kết Nối Gia Đình",
    description: "Mời người thân tham gia và cùng nhau xây dựng lịch sử gia đình.",
  },
  {
    icon: "📅",
    title: "Sự Kiện Gia Đình",
    description: "Lên lịch và chia sẻ các sự kiện gia đình quan trọng.",
  },
  {
    icon: "🎯",
    title: "Thống Kê & Phân Tích",
    description: "Xem các thống kê chi tiết về cấu trúc và lịch sử gia đình của bạn.",
  },
]

export default function Services() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Tính Năng Chính</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Mọi công cụ bạn cần để bảo tồn và chia sẻ lịch sử gia đình.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <Card key={idx} className="border-border hover:border-primary/50 hover:shadow-lg transition-all">
              <CardHeader>
                <div className="text-4xl mb-4">{service.icon}</div>
                <CardTitle>{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
