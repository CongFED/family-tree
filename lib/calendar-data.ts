export interface CalendarNote {
  date: string // Format: YYYY-MM-DD
  title: string
  description: string
  color: "red" | "blue" | "green" | "yellow" | "purple"
}

export const defaultNotes: CalendarNote[] = [
  {
    date: "2024-01-15",
    title: "Sinh nhật Ông ngoài",
    description: "Tổ chức tiệc sinh nhật kỷ niệm 80 tuổi",
    color: "red",
  },
  {
    date: "2024-02-10",
    title: "Tết Nguyên Đán",
    description: "Gia đình sum vầy tại nhà",
    color: "red",
  },
  {
    date: "2024-03-08",
    title: "Ngày Quốc tế Phụ nữ",
    description: "Tặng quà cho mẹ và các chị em",
    color: "purple",
  },
  {
    date: "2024-06-01",
    title: "Ngày Quốc tế Thiếu nhi",
    description: "Đưa con em đi chơi công viên",
    color: "blue",
  },
  {
    date: "2024-09-02",
    title: "Lễ Quốc khánh",
    description: "Gia đình xem diễu hành",
    color: "yellow",
  },
]
