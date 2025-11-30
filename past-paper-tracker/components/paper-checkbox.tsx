"use client"

import type { Paper } from "@/types"

interface PaperCheckboxProps {
  paper: Paper
  subjectId: string
  year: number
  onToggle: (subjectId: string, year: number, paperId: number) => void
}

export default function PaperCheckbox({ paper, subjectId, year, onToggle }: PaperCheckboxProps) {
  return (
    <button
      onClick={() => onToggle(subjectId, year, paper.id)}
      className={`
        relative p-3 rounded-lg border-2 transition-all duration-200 font-medium text-sm
        flex items-center justify-center gap-2 group
        ${
          paper.completed
            ? "border-accent bg-accent/10 text-accent"
            : "border-border bg-card hover:border-accent/50 text-card-foreground hover:bg-accent/5"
        }
      `}
    >
      <div
        className={`
          w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200
          ${paper.completed ? "bg-accent border-accent" : "border-muted-foreground group-hover:border-accent"}
        `}
      >
        {paper.completed && (
          <svg className="w-3 h-3 text-accent-foreground animate-pop-checkbox" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
              clipRule="evenodd"
            />
          </svg>
        )}
      </div>
      <span className="text-xs md:text-sm">{paper.name}</span>
    </button>
  )
}
