"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight } from "lucide-react"

export default function CTA() {
  return (
    <section className="py-24 bg-primary/5">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="relative">
          {/* Background decoration */}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 to-accent/10 blur-3xl -z-10" />

          <div className="bg-primary/95 rounded-2xl p-12 md:p-16 text-center space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground">
              Bắt Đầu Bảo Tồn Lịch Sử Gia Đình Ngay Hôm Nay
            </h2>

            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Tham gia hàng ngàn gia đình đang sử dụng Gia Phả để lưu giữ, chia sẻ và kết nối qua các thế hệ.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Nhập email của bạn"
                className="bg-primary-foreground text-foreground placeholder:text-muted-foreground"
              />
              <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 whitespace-nowrap">
                Bắt Đầu <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>

            <p className="text-sm text-primary-foreground/80">Miễn phí. Không cần thẻ tín dụng.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
