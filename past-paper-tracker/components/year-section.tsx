"use client"

import { ChevronDown } from "lucide-react"
import PaperCheckbox from "./paper-checkbox"
import type { YearData } from "@/types"

interface YearSectionProps {
  year: YearData
  subjectId: string
  onTogglePaper: (subjectId: string, year: number, paperId: number) => void
  onToggleYear: (subjectId: string, year: number) => void
}

export default function YearSection({ year, subjectId, onTogglePaper, onToggleYear }: YearSectionProps) {
  const isExpanded = year.expanded !== false
  const completedCount = year.papers.filter((p) => p.completed).length
  const totalCount = year.papers.length

  return (
    <div>
      <button
        onClick={() => onToggleYear(subjectId, year.year)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-muted/50 transition-colors duration-200 group/year"
      >
        <div className="flex items-center gap-4 flex-1 text-left">
          <div className={`transform transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}>
            <ChevronDown className="w-5 h-5 text-muted-foreground group-hover/year:text-accent" />
          </div>
          <div>
            <div className="font-semibold text-card-foreground text-lg">{year.year}</div>
            <div className="text-xs text-muted-foreground">
              {completedCount} of {totalCount} completed
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
            <span className="text-xs font-bold text-accent">{completedCount}</span>
          </div>
        </div>
      </button>

      {/* Papers Grid */}
      {isExpanded && (
        <div className="px-6 py-4 bg-background/30 grid grid-cols-2 md:grid-cols-3 gap-3 animate-fade-in">
          {year.papers.map((paper) => (
            <PaperCheckbox
              key={paper.id}
              paper={paper}
              subjectId={subjectId}
              year={year.year}
              onToggle={onTogglePaper}
            />
          ))}
        </div>
      )}
    </div>
  )
}
