"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="/vintage-family-portrait-with-old-photos-and-family.jpg"
          alt="Gia đình truyền thống"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 max-w-4xl">
        <div className="text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary border border-primary/20">
            <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
            <span className="text-sm font-medium">Bảo Tồn Di Sản Gia Đình</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground leading-tight">
            Kết Nối{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Lịch Sử</span> Gia
            Đình Của Bạn
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Khám phá, lưu giữ và chia sẻ câu chuyện gia đình của bạn với công nghệ cây gia phả hiện đại. Kết nối với
            những người thân qua các thế hệ.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link href="/family-tree">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground w-full">
                Xem Cây Gia Phả
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
            <Link href="/family-management">
              <Button size="lg" variant="outline" className="w-full bg-transparent">
                Quản Lý Gia Phả
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Image */}
      <div className="absolute bottom-0 right-0 w-1/2 h-1/2 -z-0 opacity-40 pointer-events-none hidden lg:block">
        <img
          src="/family-tree-genealogy-illustration-with-connected-.jpg"
          alt="Cây gia phả"
          className="w-full h-full object-contain"
        />
      </div>
    </section>
  )
}
