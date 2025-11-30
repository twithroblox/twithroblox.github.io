"use client"

import { useState } from "react"
import { Plus } from "lucide-react"
import YearSection from "./year-section"
import ProgressBar from "./progress-bar"
import type { Subject } from "@/types"

interface SubjectCardProps {
  subject: Subject
  onTogglePaper: (subjectId: string, year: number, paperId: number) => void
  onToggleYear: (subjectId: string, year: number) => void
  onAddYear: (subjectId: string, year: number) => void
}

export default function SubjectCard({ subject, onTogglePaper, onToggleYear, onAddYear }: SubjectCardProps) {
  const [showAddYear, setShowAddYear] = useState(false)
  const [newYear, setNewYear] = useState("")

  const totalPapers = subject.years.reduce((sum, y) => sum + y.papers.length, 0)
  const completedPapers = subject.years.reduce((sum, y) => sum + y.papers.filter((p) => p.completed).length, 0)
  const progress = Math.round((completedPapers / totalPapers) * 100)

  const handleAddYear = () => {
    const year = Number.parseInt(newYear)
    if (year && year > 0) {
      onAddYear(subject.id, year)
      setNewYear("")
      setShowAddYear(false)
    }
  }

  return (
    <div className="animate-slide-in-up group">
      <div className="rounded-2xl border border-border bg-card shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-border bg-gradient-to-r from-background to-card">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-xl font-bold text-card-foreground mb-1">{subject.name}</h2>
              <p className="text-sm text-muted-foreground">{subject.board}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-accent">{progress}%</div>
              <div className="text-xs text-muted-foreground">
                {completedPapers} of {totalPapers}
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <ProgressBar progress={progress} />
        </div>

        {/* Years List */}
        <div className="divide-y divide-border">
          {subject.years.map((yearData) => (
            <YearSection
              key={yearData.year}
              year={yearData}
              subjectId={subject.id}
              onTogglePaper={onTogglePaper}
              onToggleYear={onToggleYear}
            />
          ))}
        </div>

        {/* Add Custom Year */}
        <div className="p-6 border-t border-border bg-gradient-to-r from-background to-card">
          {!showAddYear ? (
            <button
              onClick={() => setShowAddYear(true)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg border border-dashed border-border hover:border-accent hover:bg-accent/5 transition-colors duration-200 text-muted-foreground hover:text-accent font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Custom Year
            </button>
          ) : (
            <div className="flex gap-2">
              <input
                type="number"
                value={newYear}
                onChange={(e) => setNewYear(e.target.value)}
                placeholder="Enter year (e.g., 2026)"
                className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent"
                autoFocus
              />
              <button
                onClick={handleAddYear}
                className="px-4 py-2 rounded-lg bg-accent text-accent-foreground font-medium hover:opacity-90 transition-opacity"
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowAddYear(false)
                  setNewYear("")
                }}
                className="px-4 py-2 rounded-lg bg-muted text-muted-foreground font-medium hover:bg-border transition-colors"
              >
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
