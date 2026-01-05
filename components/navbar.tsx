"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import { useState } from "react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 w-full bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border z-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="font-bold text-xl text-foreground">
            🌳 Gia Phả
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex gap-6">
            <Link href="/" className="text-muted-foreground hover:text-foreground transition">
              Trang Chủ
            </Link>
            <Link href="/family-tree" className="text-muted-foreground hover:text-foreground transition">
              Cây Gia Phả
            </Link>
            <Link href="/gallery" className="text-muted-foreground hover:text-foreground transition">
              Thư Viện Ảnh
            </Link>
            <Link href="/calendar" className="text-muted-foreground hover:text-foreground transition">
              Lịch Gia Đình
            </Link>
            {/* </CHANGE> */}
            <Link href="/family-management" className="text-muted-foreground hover:text-foreground transition">
              Quản Lý
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link
              href="/"
              className="block text-muted-foreground hover:text-foreground transition py-2"
              onClick={() => setIsOpen(false)}
            >
              Trang Chủ
            </Link>
            <Link
              href="/family-tree"
              className="block text-muted-foreground hover:text-foreground transition py-2"
              onClick={() => setIsOpen(false)}
            >
              Cây Gia Phả
            </Link>
            <Link
              href="/gallery"
              className="block text-muted-foreground hover:text-foreground transition py-2"
              onClick={() => setIsOpen(false)}
            >
              Thư Viện Ảnh
            </Link>
            <Link
              href="/calendar"
              className="block text-muted-foreground hover:text-foreground transition py-2"
              onClick={() => setIsOpen(false)}
            >
              Lịch Gia Đình
            </Link>
            {/* </CHANGE> */}
            <Link
              href="/family-management"
              className="block text-muted-foreground hover:text-foreground transition py-2"
              onClick={() => setIsOpen(false)}
            >
              Quản Lý
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}
