// Mock data for family tree
export interface FamilyMember {
  id: string
  name: string
  birthYear?: number
  deathYear?: number
  gender: "male" | "female"
  photo?: string
  parentId?: string
  spouseId?: string
  notes?: string
}

export const initialFamilyData: FamilyMember[] = [
  {
    id: "1",
    name: "Trần Văn A (Tổ Tiên)",
    birthYear: 1920,
    deathYear: 1995,
    gender: "male",
    photo: "/elderly-man-traditional.jpg",
  },
  {
    id: "2",
    name: "Trần Thị B (Tổ Tiên)",
    birthYear: 1925,
    deathYear: 2000,
    gender: "female",
    photo: "/elderly-woman-traditional.jpg",
  },
  {
    id: "3",
    name: "Trần Văn C (Cha)",
    birthYear: 1950,
    gender: "male",
    parentId: "1",
    spouseId: "4",
    photo: "/middle-aged-man-contemplative.png",
  },
  {
    id: "4",
    name: "Nguyễn Thị D (Mẹ)",
    birthYear: 1952,
    gender: "female",
    photo: "/middle-aged-woman.png",
  },
  {
    id: "5",
    name: "Trần Văn E (Anh)",
    birthYear: 1975,
    gender: "male",
    parentId: "3",
    spouseId: "6",
    photo: "/young-man-contemplative.png",
  },
  {
    id: "6",
    name: "Phạm Thị F (Chị Dâu)",
    birthYear: 1978,
    gender: "female",
    photo: "/young-woman-smiling.png",
  },
  {
    id: "7",
    name: "Trần Văn G (Em)",
    birthYear: 1980,
    gender: "male",
    parentId: "3",
    spouseId: "8",
    photo: "/man-in-casual-wear.jpg",
  },
  {
    id: "8",
    name: "Đặng Thị H (Em Dâu)",
    birthYear: 1982,
    gender: "female",
    photo: "/diverse-woman-smiling.png",
  },
  {
    id: "9",
    name: "Trần Văn I (Con Trai)",
    birthYear: 2003,
    gender: "male",
    parentId: "5",
    photo: "/young-boy.png",
  },
  {
    id: "10",
    name: "Trần Thị J (Con Gái)",
    birthYear: 2005,
    gender: "female",
    parentId: "5",
    photo: "/young-girl.jpg",
  },
]
