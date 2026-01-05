"use client"

import Link from "next/link"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 max-w-6xl py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-xl font-bold text-foreground mb-4">Gia Phả</h3>
            <p className="text-muted-foreground mb-6">
              Bảo tồn và chia sẻ lịch sử gia đình của bạn với công nghệ hiện đại.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Sản Phẩm</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link href="/family-tree" className="hover:text-foreground transition">
                  Xem Cây Gia Phả
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-foreground transition">
                  Thư Viện Ảnh
                </Link>
              </li>
              <li>
                <Link href="/calendar" className="hover:text-foreground transition">
                  Lịch Gia Đình
                </Link>
              </li>
              <li>
                <Link href="/family-management" className="hover:text-foreground transition">
                  Quản Lý Gia Phả
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Giá Cả
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Bảo Mật
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Công Ty</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Về Chúng Tôi
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Blog
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Việc Làm
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Liên Hệ
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-foreground mb-4">Pháp Lý</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Điều Khoản Dịch Vụ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Chính Sách Bảo Mật
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Cookie
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-foreground transition">
                  Tuân Thủ
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-muted-foreground text-sm">© {currentYear} Gia Phả. Bảo lưu mọi quyền.</p>
          <div className="flex gap-6">
            <a href="#" className="text-muted-foreground hover:text-foreground transition">
              Facebook
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition">
              Twitter
            </a>
            <a href="#" className="text-muted-foreground hover:text-foreground transition">
              Instagram
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
