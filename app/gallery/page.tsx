"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft, Download, Heart } from "lucide-react"
import { galleryData } from "@/lib/gallery-data"
import { Dialog, DialogContent } from "@/components/ui/dialog"

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; caption: string } | null>(null)
  const [favorites, setFavorites] = useState<Set<string>>(new Set())
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  const toggleFavorite = (imageSrc: string) => {
    setFavorites((prev) => {
      const newFav = new Set(prev)
      if (newFav.has(imageSrc)) {
        newFav.delete(imageSrc)
      } else {
        newFav.add(imageSrc)
      }
      return newFav
    })
  }

  const filteredData = activeCategory ? galleryData.filter((group) => group.category === activeCategory) : galleryData

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center gap-2 mb-8 text-primary hover:underline">
          <ChevronLeft size={20} />
          <span>Quay lại trang chủ</span>
        </Link>

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4">Thư Viện Ảnh Gia Đình</h1>
          <p className="text-lg text-muted-foreground">
            Khám phá những khoảnh khắc quý báu từ các thế hệ trong gia đình chúng ta
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          <Button variant={activeCategory === null ? "default" : "outline"} onClick={() => setActiveCategory(null)}>
            Tất cả
          </Button>
          {galleryData.map((group) => (
            <Button
              key={group.category}
              variant={activeCategory === group.category ? "default" : "outline"}
              onClick={() => setActiveCategory(group.category)}
            >
              {group.title}
            </Button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="space-y-16">
          {filteredData.map((group) => (
            <div key={group.id}>
              <h2 className="text-3xl font-bold mb-8">{group.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {group.images.map((image, idx) => (
                  <div key={idx} className="relative group">
                    <div
                      className="relative h-64 rounded-lg overflow-hidden cursor-pointer bg-muted"
                      onClick={() => setSelectedImage(image)}
                    >
                      <img
                        src={image.src || "/placeholder.svg"}
                        alt={image.caption}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-colors" />

                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation()
                            toggleFavorite(image.src)
                          }}
                          className="bg-white/80 hover:bg-white p-2 rounded-lg transition-colors"
                        >
                          <Heart
                            size={20}
                            className={favorites.has(image.src) ? "fill-red-500 text-red-500" : "text-gray-600"}
                          />
                        </button>
                        <button
                          className="bg-white/80 hover:bg-white p-2 rounded-lg transition-colors"
                          title="Tải xuống"
                        >
                          <Download size={20} className="text-gray-600" />
                        </button>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-muted-foreground text-center">{image.caption}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Image Viewer Modal */}
      <Dialog open={!!selectedImage} onOpenChange={() => setSelectedImage(null)}>
        <DialogContent className="max-w-4xl">
          {selectedImage && (
            <div>
              <img
                src={selectedImage.src || "/placeholder.svg"}
                alt={selectedImage.caption}
                className="w-full h-auto rounded-lg"
              />
              <p className="mt-4 text-center text-muted-foreground">{selectedImage.caption}</p>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </main>
  )
}
