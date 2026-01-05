"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ChevronLeft, ChevronRight, Trash2, Edit2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { type CalendarNote, defaultNotes } from "@/lib/calendar-data"

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date(2024, 0, 1))
  const [notes, setNotes] = useState<CalendarNote[]>(defaultNotes)
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingNote, setEditingNote] = useState<CalendarNote | null>(null)
  const [formData, setFormData] = useState({ title: "", description: "", color: "blue" as const })

  // Load notes from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("familyCalendarNotes")
    if (stored) {
      try {
        setNotes(JSON.parse(stored))
      } catch (e) {
        console.error("[v0] Error loading notes from localStorage")
      }
    }
  }, [])

  // Save notes to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("familyCalendarNotes", JSON.stringify(notes))
  }, [notes])

  const daysInMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1).getDay()

  const monthName = currentDate.toLocaleString("vi-VN", { month: "long", year: "numeric" })
  const days = Array.from({ length: daysInMonth(currentDate) }, (_, i) => i + 1)
  const emptyDays = Array.from({ length: firstDayOfMonth(currentDate) }, (_, i) => i)

  const getNotesForDate = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    return notes.filter((note) => note.date === dateStr)
  }

  const handleAddNote = () => {
    if (!selectedDate || !formData.title) return

    if (editingNote) {
      // Update existing note
      setNotes(notes.map((n) => (n === editingNote ? { ...formData, date: selectedDate } : n)))
      setEditingNote(null)
    } else {
      // Add new note
      setNotes([...notes, { ...formData, date: selectedDate }])
    }

    setFormData({ title: "", description: "", color: "blue" })
    setIsModalOpen(false)
  }

  const handleDeleteNote = (note: CalendarNote) => {
    setNotes(notes.filter((n) => n !== note))
  }

  const handleEditNote = (note: CalendarNote) => {
    setEditingNote(note)
    setFormData({ title: note.title, description: note.description, color: note.color })
    setIsModalOpen(true)
  }

  const handleOpenModal = (day: number) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`
    setSelectedDate(dateStr)
    setEditingNote(null)
    setFormData({ title: "", description: "", color: "blue" })
    setIsModalOpen(true)
  }

  const colorMap = {
    red: "bg-red-100 border-red-300 text-red-800",
    blue: "bg-blue-100 border-blue-300 text-blue-800",
    green: "bg-green-100 border-green-300 text-green-800",
    yellow: "bg-yellow-100 border-yellow-300 text-yellow-800",
    purple: "bg-purple-100 border-purple-300 text-purple-800",
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        {/* Back Button */}
        <Link href="/" className="inline-flex items-center gap-2 mb-8 text-primary hover:underline">
          <ChevronLeft size={20} />
          <span>Quay lại trang chủ</span>
        </Link>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-5xl font-bold mb-2">Lịch Gia Đình</h1>
          <p className="text-lg text-muted-foreground">Ghi chú các sự kiện và kỷ niệm quan trọng của gia đình</p>
        </div>

        {/* Calendar */}
        <div className="bg-card border border-border rounded-lg p-8">
          {/* Month Navigation */}
          <div className="flex items-center justify-between mb-8">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1))}
            >
              <ChevronLeft size={20} />
            </Button>
            <h2 className="text-2xl font-bold capitalize">{monthName}</h2>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1))}
            >
              <ChevronRight size={20} />
            </Button>
          </div>

          {/* Weekdays Header */}
          <div className="grid grid-cols-7 gap-2 mb-4">
            {["CN", "T2", "T3", "T4", "T5", "T6", "T7"].map((day) => (
              <div key={day} className="text-center font-semibold text-muted-foreground py-2">
                {day}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-2">
            {/* Empty days */}
            {emptyDays.map((_, i) => (
              <div key={`empty-${i}`} className="aspect-square bg-muted/30 rounded-lg" />
            ))}

            {/* Calendar days */}
            {days.map((day) => {
              const dayNotes = getNotesForDate(day)
              const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`

              return (
                <div
                  key={day}
                  className="aspect-square border border-border rounded-lg p-2 bg-card hover:bg-muted/50 transition-colors cursor-pointer overflow-auto"
                  onClick={() => handleOpenModal(day)}
                >
                  <div className="text-sm font-semibold mb-1">{day}</div>
                  <div className="space-y-1">
                    {dayNotes.slice(0, 2).map((note, idx) => (
                      <div
                        key={idx}
                        className={`text-xs p-1 rounded truncate border ${colorMap[note.color]}`}
                        onClick={(e) => {
                          e.stopPropagation()
                          handleEditNote(note)
                          setSelectedDate(dateStr)
                          setIsModalOpen(true)
                        }}
                      >
                        {note.title}
                      </div>
                    ))}
                    {dayNotes.length > 2 && (
                      <div className="text-xs text-muted-foreground">+{dayNotes.length - 2} ghi chú</div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* All Notes List */}
        {notes.length > 0 && (
          <div className="mt-12">
            <h3 className="text-2xl font-bold mb-6">Tất cả ghi chú</h3>
            <div className="space-y-3">
              {notes
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .map((note, idx) => (
                  <div key={idx} className={`p-4 rounded-lg border ${colorMap[note.color]}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="font-semibold">{note.title}</div>
                        <div className="text-sm mt-1 opacity-80">{note.description}</div>
                        <div className="text-xs mt-2 opacity-60">{new Date(note.date).toLocaleDateString("vi-VN")}</div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => {
                            handleEditNote(note)
                            setSelectedDate(note.date)
                            setIsModalOpen(true)
                          }}
                          className="p-2 hover:bg-black/10 rounded transition-colors"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteNote(note)}
                          className="p-2 hover:bg-black/10 rounded transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Note Modal */}
      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>{editingNote ? "Chỉnh sửa ghi chú" : "Thêm ghi chú mới"}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            {selectedDate && (
              <div className="text-sm text-muted-foreground">
                Ngày: {new Date(selectedDate).toLocaleDateString("vi-VN")}
              </div>
            )}

            <div>
              <Label htmlFor="title">Tiêu đề</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Nhập tiêu đề ghi chú"
              />
            </div>

            <div>
              <Label htmlFor="description">Mô tả</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Nhập mô tả chi tiết"
                rows={3}
              />
            </div>

            <div>
              <Label htmlFor="color">Màu sắc</Label>
              <Select
                value={formData.color}
                onValueChange={(color) => setFormData({ ...formData, color: color as any })}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="red">Đỏ</SelectItem>
                  <SelectItem value="blue">Xanh dương</SelectItem>
                  <SelectItem value="green">Xanh lá</SelectItem>
                  <SelectItem value="yellow">Vàng</SelectItem>
                  <SelectItem value="purple">Tím</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-3 pt-4">
              <Button variant="outline" onClick={() => setIsModalOpen(false)}>
                Hủy
              </Button>
              <Button onClick={handleAddNote} disabled={!formData.title}>
                {editingNote ? "Cập nhật" : "Thêm ghi chú"}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  )
}
