"use client"

import type React from "react"

import { useState, useMemo } from "react"
import type { FamilyMember } from "@/lib/family-data"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Search, Users, GitBranch, X, Save, RotateCcw } from "lucide-react"
import Image from "next/image"

interface FamilyTreeViewerProps {
  members: FamilyMember[]
}

export function FamilyTreeViewer({ members: initialMembers }: FamilyTreeViewerProps) {
  const [members, setMembers] = useState<FamilyMember[]>(initialMembers)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null)
  const [draggedMember, setDraggedMember] = useState<FamilyMember | null>(null)
  const [hasChanges, setHasChanges] = useState(false)

  const filteredMembers = useMemo(() => {
    return members.filter((member) => member.name.toLowerCase().includes(searchTerm.toLowerCase()))
  }, [members, searchTerm])

  const rootMembers = useMemo(() => {
    return members.filter((m) => !m.parentId)
  }, [members])

  const getChildrenCount = (parentId: string) => {
    return members.filter((m) => m.parentId === parentId).length
  }

  const getTotalDescendants = (memberId: string): number => {
    const children = members.filter((m) => m.parentId === memberId)
    let total = children.length
    children.forEach((child) => {
      total += getTotalDescendants(child.id)
    })
    return total
  }

  const handleDragStart = (e: React.DragEvent, member: FamilyMember) => {
    setDraggedMember(member)
    e.dataTransfer.effectAllowed = "move"
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = "move"
  }

  const handleDropOnGeneration = (e: React.DragEvent, newParentId: string | undefined) => {
    e.preventDefault()
    if (!draggedMember) return

    // Update the member's parent
    const updatedMembers = members.map((m) => (m.id === draggedMember.id ? { ...m, parentId: newParentId } : m))
    setMembers(updatedMembers)
    setHasChanges(true)
    setDraggedMember(null)

    // Auto-save to localStorage
    saveToLocalStorage(updatedMembers)
  }

  const saveToLocalStorage = (data: FamilyMember[]) => {
    try {
      localStorage.setItem("familyTreeData", JSON.stringify(data, null, 2))
    } catch (error) {
      console.error("Error saving to localStorage:", error)
    }
  }

  const handleSave = () => {
    saveToLocalStorage(members)
    setHasChanges(false)
    alert("Dữ liệu gia phả đã được lưu thành công!")
  }

  const handleReset = () => {
    setMembers(initialMembers)
    setHasChanges(false)
    localStorage.removeItem("familyTreeData")
  }

  return (
    <div className="w-full space-y-8">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-6 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-primary/20">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Tổng thành viên</p>
              <p className="text-3xl font-bold text-foreground">{members.length}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-2 border-accent/20 bg-gradient-to-br from-accent/5 to-accent/10">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-accent/20">
              <GitBranch className="w-6 h-6 text-accent" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Thế hệ</p>
              <p className="text-3xl font-bold text-foreground">5</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-lg bg-primary/20">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground font-medium">Gia đình gốc</p>
              <p className="text-3xl font-bold text-foreground">{rootMembers.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
        <Input
          placeholder="Tìm kiếm thành viên gia đình..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-12 py-3 h-auto border-2 border-primary/20 focus:border-primary transition-colors"
        />
      </div>

      {hasChanges && (
        <div className="flex gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg items-center justify-between">
          <p className="text-amber-700 font-medium">Bạn có thay đổi chưa lưu</p>
          <div className="flex gap-2">
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
            >
              <Save className="w-4 h-4" />
              Lưu thay đổi
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2 bg-muted text-foreground rounded-lg font-medium hover:bg-muted/80 transition-colors flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Hoàn tác
            </button>
          </div>
        </div>
      )}

      {/* Family Tree Display */}
      <div className="space-y-12">
        <div
          className="space-y-6 p-6 rounded-lg border-2 border-dashed border-primary/30 bg-primary/5 hover:border-primary/50 hover:bg-primary/10 transition-all"
          onDragOver={handleDragOver}
          onDrop={(e) => handleDropOnGeneration(e, undefined)}
        >
          <div className="relative">
            <h2 className="text-2xl font-bold text-foreground">Thế hệ I - Tổ Tiên</h2>
            <div className="absolute bottom-0 left-0 w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full"></div>
            {draggedMember && !draggedMember.parentId === undefined && (
              <p className="text-xs text-primary/70 mt-2">Thả để đưa vào thế hệ gốc</p>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {rootMembers.map((member) => (
              <div key={member.id} draggable onDragStart={(e) => handleDragStart(e, member)} className="cursor-move">
                <MemberCard
                  member={member}
                  isSelected={selectedMember?.id === member.id}
                  onSelect={setSelectedMember}
                  childrenCount={getChildrenCount(member.id)}
                  descendantsCount={getTotalDescendants(member.id)}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Children Generations */}
        {rootMembers.map((parent, idx) => {
          const children = members.filter((m) => m.parentId === parent.id)
          if (children.length === 0) return null

          return (
            <div
              key={parent.id}
              className="space-y-6 p-6 rounded-lg border-2 border-dashed border-accent/30 bg-accent/5 hover:border-accent/50 hover:bg-accent/10 transition-all"
              onDragOver={handleDragOver}
              onDrop={(e) => handleDropOnGeneration(e, parent.id)}
            >
              <div className="relative pl-6">
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/50 to-primary/10 rounded-full"></div>
                <h2 className="text-2xl font-bold text-foreground">
                  Thế hệ {idx + 2} - Con em của {parent.name}
                </h2>
                <div className="absolute bottom-0 left-6 w-20 h-1 bg-gradient-to-r from-primary to-accent rounded-full mt-2"></div>
                {draggedMember && draggedMember.parentId !== parent.id && (
                  <p className="text-xs text-accent/70 mt-2">Thả để chuyển vào thế hệ này</p>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {children.map((child) => (
                  <div key={child.id} draggable onDragStart={(e) => handleDragStart(e, child)} className="cursor-move">
                    <MemberCard
                      member={child}
                      isSelected={selectedMember?.id === child.id}
                      onSelect={setSelectedMember}
                      childrenCount={getChildrenCount(child.id)}
                      descendantsCount={getTotalDescendants(child.id)}
                    />
                  </div>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Member Details Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <Card className="w-full max-w-2xl border-2 border-primary/30 bg-background shadow-2xl animate-in fade-in zoom-in-95 duration-300">
            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <h2 className="text-3xl font-bold text-foreground">{selectedMember.name}</h2>
                <button
                  onClick={() => setSelectedMember(null)}
                  className="p-2 hover:bg-muted rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex justify-center">
                  <Image
                    src={selectedMember.photo || "/placeholder.svg?height=250&width=250&query=profile"}
                    alt={selectedMember.name}
                    width={250}
                    height={250}
                    className="rounded-xl object-cover w-48 h-48 border-2 border-primary/20 shadow-lg"
                  />
                </div>
                <div className="md:col-span-2 space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <p className="text-xs font-semibold text-primary uppercase tracking-wide">Giới tính</p>
                      <p className="text-lg font-semibold text-foreground mt-1">
                        {selectedMember.gender === "male" ? "Nam" : "Nữ"}
                      </p>
                    </div>
                    {selectedMember.birthYear && (
                      <div className="p-4 bg-accent/5 rounded-lg border border-accent/20">
                        <p className="text-xs font-semibold text-accent uppercase tracking-wide">Năm sinh</p>
                        <p className="text-lg font-semibold text-foreground mt-1">{selectedMember.birthYear}</p>
                      </div>
                    )}
                    {selectedMember.deathYear && (
                      <div className="p-4 bg-red-500/5 rounded-lg border border-red-500/20">
                        <p className="text-xs font-semibold text-red-600 uppercase tracking-wide">Năm mất</p>
                        <p className="text-lg font-semibold text-foreground mt-1">{selectedMember.deathYear}</p>
                      </div>
                    )}
                    {getChildrenCount(selectedMember.id) > 0 && (
                      <div className="p-4 bg-blue-500/5 rounded-lg border border-blue-500/20">
                        <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">Con cái</p>
                        <p className="text-lg font-semibold text-foreground mt-1">
                          {getChildrenCount(selectedMember.id)}
                        </p>
                      </div>
                    )}
                  </div>

                  {selectedMember.notes && (
                    <div className="p-4 bg-muted/50 rounded-lg border border-border">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                        Ghi chú
                      </p>
                      <p className="text-foreground leading-relaxed">{selectedMember.notes}</p>
                    </div>
                  )}

                  {selectedMember.parentId && (
                    <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
                      <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2">Cha mẹ</p>
                      <p className="text-foreground font-medium">
                        {members.find((m) => m.id === selectedMember.parentId)?.name}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </Card>
        </div>
      )}

      {filteredMembers.length === 0 && searchTerm && (
        <Card className="p-8 text-center bg-muted/50 border-2 border-dashed border-muted-foreground/30">
          <Search className="w-12 h-12 mx-auto text-muted-foreground/30 mb-3" />
          <p className="text-lg text-muted-foreground">Không tìm thấy thành viên "{searchTerm}"</p>
        </Card>
      )}
    </div>
  )
}

function MemberCard({
  member,
  isSelected,
  onSelect,
  childrenCount,
  descendantsCount,
}: {
  member: FamilyMember
  isSelected: boolean
  onSelect: (member: FamilyMember) => void
  childrenCount: number
  descendantsCount: number
}) {
  return (
    <Card
      onClick={() => onSelect(member)}
      className={`p-5 cursor-pointer transition-all duration-300 transform hover:scale-105 border-2 ${
        isSelected
          ? "border-primary bg-gradient-to-br from-primary/10 to-primary/5 shadow-lg"
          : "border-primary/20 hover:border-primary/50 bg-card hover:shadow-md"
      }`}
    >
      <div className="text-center space-y-4">
        <div className="relative inline-block">
          <Image
            src={member.photo || "/placeholder.svg?height=120&width=120&query=profile"}
            alt={member.name}
            width={120}
            height={120}
            className="w-24 h-24 rounded-full object-cover border-2 border-primary/30"
          />
          {descendantsCount > 0 && (
            <div className="absolute -bottom-2 -right-2 bg-primary text-white text-xs font-bold rounded-full w-7 h-7 flex items-center justify-center border-2 border-background shadow-md">
              {descendantsCount}
            </div>
          )}
        </div>
        <div>
          <h4 className="font-bold text-foreground text-base line-clamp-2">{member.name}</h4>
          <p className="text-xs text-muted-foreground mt-1">
            {member.birthYear && `b. ${member.birthYear}`}
            {member.deathYear && ` - ${member.deathYear}`}
          </p>
          {childrenCount > 0 && <p className="text-xs text-primary font-semibold mt-2">👨‍👩‍👧‍👦 {childrenCount} con</p>}
        </div>
      </div>
    </Card>
  )
}
