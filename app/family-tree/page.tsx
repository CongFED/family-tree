import { FamilyTreeViewer } from "@/components/family-tree-viewer"
import { initialFamilyData } from "@/lib/family-data"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Cây Gia Phả - Xem Dòng Họ | Gia Phả",
  description: "Xem và khám phá cây gia phả chi tiết với thông tin các thế hệ gia đình",
}

export default function FamilyTreePage() {
  return (
    <main className="min-h-screen bg-background pt-20 pb-12">
      <div className="border-b border-primary/10 bg-gradient-to-b from-primary/5 to-transparent mb-12">
        <div className="container mx-auto px-4 max-w-6xl py-12">
          <div className="space-y-4">
            <div className="inline-block">
              <span className="text-sm font-semibold text-primary uppercase tracking-widest">Khám Phá Dòng Họ</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
              Cây Gia Phả
              <br />
              <span className="bg-gradient-to-r from-primary via-primary to-accent bg-clip-text text-transparent">
                Kết Nối Các Thế Hệ
              </span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Xem, quản lý và khám phá thông tin chi tiết về các thế hệ gia đình. Bấm vào từng thành viên để tìm hiểu
              thêm về lịch sử và những câu chuyện gia đình.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl">
        <FamilyTreeViewer members={initialFamilyData} />
      </div>
    </main>
  )
}
