"use client"

import { useState } from "react"
import { initialFamilyData, type FamilyMember } from "@/lib/family-data"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Plus, Edit2, Trash2, Save, X } from "lucide-react"

export default function FamilyManagementPage() {
  const [members, setMembers] = useState<FamilyMember[]>(initialFamilyData)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editFormData, setEditFormData] = useState<Partial<FamilyMember>>({})
  const [showAddForm, setShowAddForm] = useState(false)
  const [newMember, setNewMember] = useState<Partial<FamilyMember>>({
    gender: "male",
  })

  const handleAddMember = () => {
    if (newMember.name && newMember.gender) {
      const id = Date.now().toString()
      setMembers([...members, { ...newMember, id } as FamilyMember])
      setNewMember({ gender: "male" })
      setShowAddForm(false)
    }
  }

  const handleStartEdit = (member: FamilyMember) => {
    setEditingId(member.id)
    setEditFormData({ ...member })
  }

  const handleSaveEdit = () => {
    if (editingId && editFormData.name) {
      setMembers(members.map((m) => (m.id === editingId ? { ...m, ...editFormData } : m)))
      setEditingId(null)
      setEditFormData({})
    }
  }

  const handleDeleteMember = (id: string) => {
    setMembers(members.filter((m) => m.id !== id))
  }

  return (
    <main className="min-h-screen bg-background pt-20 pb-12">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="space-y-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-4xl font-bold text-foreground">Quản Lý Gia Phả</h1>
              <p className="mt-2 text-muted-foreground">Thêm, chỉnh sửa, hoặc xóa thành viên gia đình</p>
            </div>
            <Button onClick={() => setShowAddForm(true)} className="gap-2" size="lg">
              <Plus className="w-5 h-5" />
              Thêm Thành Viên
            </Button>
          </div>

          {/* Add Form */}
          {showAddForm && (
            <Card className="p-6 bg-card">
              <h2 className="text-xl font-semibold mb-4">Thêm Thành Viên Mới</h2>
              <div className="space-y-4">
                <Input
                  placeholder="Tên đầy đủ"
                  value={newMember.name || ""}
                  onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    type="number"
                    placeholder="Năm sinh"
                    value={newMember.birthYear || ""}
                    onChange={(e) => setNewMember({ ...newMember, birthYear: Number.parseInt(e.target.value) })}
                  />
                  <Input
                    type="number"
                    placeholder="Năm mất (nếu có)"
                    value={newMember.deathYear || ""}
                    onChange={(e) =>
                      setNewMember({ ...newMember, deathYear: Number.parseInt(e.target.value) || undefined })
                    }
                  />
                </div>
                <select
                  value={newMember.gender}
                  onChange={(e) => setNewMember({ ...newMember, gender: e.target.value as "male" | "female" })}
                  className="w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
                >
                  <option value="male">Nam</option>
                  <option value="female">Nữ</option>
                </select>
                <Input
                  placeholder="Ghi chú (tuỳ chọn)"
                  value={newMember.notes || ""}
                  onChange={(e) => setNewMember({ ...newMember, notes: e.target.value })}
                />
                <div className="flex gap-2">
                  <Button onClick={handleAddMember} variant="default">
                    Lưu
                  </Button>
                  <Button onClick={() => setShowAddForm(false)} variant="outline">
                    Hủy
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Members Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Tên</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Giới Tính</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Sinh - Mất</th>
                  <th className="px-4 py-3 text-left font-semibold text-foreground">Hành Động</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member) =>
                  editingId === member.id ? (
                    <tr key={member.id} className="border-b border-border bg-muted/30">
                      <td className="px-4 py-3">
                        <Input
                          value={editFormData.name || ""}
                          onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                          className="h-8"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <select
                          value={editFormData.gender}
                          onChange={(e) =>
                            setEditFormData({ ...editFormData, gender: e.target.value as "male" | "female" })
                          }
                          className="h-8 px-2 border border-input rounded-md bg-background text-foreground text-sm"
                        >
                          <option value="male">Nam</option>
                          <option value="female">Nữ</option>
                        </select>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <Input
                            type="number"
                            value={editFormData.birthYear || ""}
                            onChange={(e) =>
                              setEditFormData({ ...editFormData, birthYear: Number.parseInt(e.target.value) })
                            }
                            placeholder="Sinh"
                            className="h-8 w-20 text-sm"
                          />
                          <Input
                            type="number"
                            value={editFormData.deathYear || ""}
                            onChange={(e) =>
                              setEditFormData({
                                ...editFormData,
                                deathYear: Number.parseInt(e.target.value) || undefined,
                              })
                            }
                            placeholder="Mất"
                            className="h-8 w-20 text-sm"
                          />
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <Button onClick={handleSaveEdit} size="sm" variant="default">
                            <Save className="w-4 h-4" />
                          </Button>
                          <Button onClick={() => setEditingId(null)} size="sm" variant="outline">
                            <X className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    <tr key={member.id} className="border-b border-border hover:bg-muted/50">
                      <td className="px-4 py-3 text-foreground font-medium">{member.name}</td>
                      <td className="px-4 py-3 text-foreground">{member.gender === "male" ? "👨 Nam" : "👩 Nữ"}</td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {member.birthYear}
                        {member.deathYear && ` - ${member.deathYear}`}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <Button onClick={() => handleStartEdit(member)} size="sm" variant="outline">
                            <Edit2 className="w-4 h-4" />
                          </Button>
                          <Button onClick={() => handleDeleteMember(member.id)} size="sm" variant="destructive">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>

          <Card className="p-4 bg-muted/30 border border-border">
            <p className="text-sm text-muted-foreground">
              Tổng cộng: <span className="font-semibold">{members.length}</span> thành viên gia đình
            </p>
          </Card>
        </div>
      </div>
    </main>
  )
}
