import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronLeft } from "lucide-react"
import { storiesData } from "@/lib/stories-data"

export const metadata: Metadata = {
  title: "Câu Chuyện Gia Đình | Gia Phả",
  description: "Đọc những câu chuyện quý báu từ các thành viên gia đình.",
}

export default function StoryDetailPage({ params }: { params: { id: string } }) {
  const storyId = Number.parseInt(params.id)
  const story = storiesData.find((s) => s.id === storyId)

  if (!story) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Câu chuyện không tìm thấy</h1>
          <Link href="/#family-stories">
            <Button>Quay lại</Button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-4xl">
        {/* Back Button */}
        <Link href="/#family-stories" className="inline-flex items-center gap-2 mb-8 text-primary hover:underline">
          <ChevronLeft size={20} />
          <span>Quay lại câu chuyện gia đình</span>
        </Link>

        {/* Main Image */}
        <div className="relative h-96 rounded-lg overflow-hidden mb-8">
          <img src={story.image || "/placeholder.svg"} alt={story.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-8">
            <h1 className="text-5xl font-bold text-white mb-4">{story.title}</h1>
            <div className="flex gap-4 text-white/90">
              <span>{story.author}</span>
              <span>•</span>
              <span>{story.date}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <article className="prose prose-invert max-w-none mb-12">
          <div className="space-y-6">
            {story.content.split("\n\n").map((paragraph, idx) => (
              <p key={idx} className="text-lg leading-relaxed text-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        </article>

        {/* Related Images */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold">Hình ảnh liên quan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {story.images.map((img, idx) => (
              <div key={idx} className="rounded-lg overflow-hidden h-64">
                <img
                  src={img || "/placeholder.svg"}
                  alt={`${story.title} - ảnh ${idx + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>
        </div>

        {/* More Stories CTA */}
        <div className="mt-16 pt-8 border-t border-border">
          <h3 className="text-2xl font-bold mb-4">Khám phá thêm câu chuyện khác</h3>
          <Link href="/#family-stories">
            <Button size="lg">Xem tất cả câu chuyện</Button>
          </Link>
        </div>
      </div>
    </main>
  )
}
