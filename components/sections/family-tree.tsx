"use client"

export default function FamilyTree() {
  return (
    <section className="py-24 bg-card">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center space-y-6 mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Cây Gia Phả Của Bạn</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Tạo và quản lý cây gia phả chi tiết của gia đình. Theo dõi mối quan hệ, lưu giữ thông tin cá nhân và hình
            ảnh.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          {/* Left - Feature List */}
          <div className="space-y-6">
            {[
              {
                title: "Tạo Dòng Tộc",
                desc: "Xây dựng cây gia phả từ nhiều thế hệ với giao diện trực quan",
              },
              {
                title: "Quản Lý Mối Quan Hệ",
                desc: "Ghi lại mối quan hệ phức tạp, hôn nhân, con cái một cách rõ ràng",
              },
              {
                title: "Lưu Trữ Hình Ảnh",
                desc: "Đăng tải và tổ chức hàng trăm hình ảnh gia đình của bạn",
              },
              {
                title: "Chia Sẻ Với Gia Đình",
                desc: "Cho phép các thành viên gia đình xem và cập nhật thông tin",
              },
            ].map((item, idx) => (
              <div key={idx} className="p-6 bg-background rounded-lg border border-border">
                <h3 className="text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Right - Image */}
          <div className="relative">
            <img
              src="/interactive-family-tree-diagram-with-multiple-gene.jpg"
              alt="Cây gia phả tương tác"
              className="w-full rounded-lg shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
