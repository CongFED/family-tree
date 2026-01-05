"use client"

import Link from "next/link"
import { storiesData } from "@/lib/stories-data"

export default function FamilyStories() {
  return (
    <section id="family-stories" className="py-24 bg-card">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Những Câu Chuyện Gia Đình</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Khám phá cách mọi người sử dụng nền tảng của chúng tôi để bảo tồn lịch sử gia đình.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {storiesData.map((story) => (
            <Link key={story.id} href={`/stories/${story.id}`}>
              <div className="group cursor-pointer h-full">
                <div className="relative h-64 rounded-lg overflow-hidden mb-6">
                  <img
                    src={story.image || "/placeholder.svg"}
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {story.title}
                </h3>
                <p className="text-muted-foreground text-lg">{story.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
