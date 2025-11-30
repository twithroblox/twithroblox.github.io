"use client"

import { useState, useEffect } from "react"
import Header from "@/components/header"
import SubjectCard from "@/components/subject-card"
import FloatingButton from "@/components/floating-button"
import type { Subject } from "@/types"

const initialData: Subject[] = [
  {
    id: "aqa-biology",
    name: "AQA A-Level Biology",
    board: "AQA",
    years: [
      {
        year: 2025,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2024,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2023,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2022,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2021,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2020,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2019,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2018,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2017,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
    ],
  },
  {
    id: "edexcel-economics",
    name: "Edexcel A-Level Economics A",
    board: "Edexcel",
    years: [
      {
        year: 2025,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2024,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2023,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2022,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2021,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2020,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2019,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2018,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
      {
        year: 2017,
        papers: [
          { id: 1, name: "Paper 1" },
          { id: 2, name: "Paper 2" },
          { id: 3, name: "Paper 3" },
        ],
      },
    ],
  },
]

export default function Home() {
  const [subjects, setSubjects] = useState<Subject[]>(initialData)
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Initialize from localStorage on mount
  useEffect(() => {
    setMounted(true)
    const saved = localStorage.getItem("paperTrackerData")
    const savedDarkMode = localStorage.getItem("paperTrackerDarkMode")

    if (saved) {
      try {
        setSubjects(JSON.parse(saved))
      } catch (e) {
        console.error("Failed to load saved data")
      }
    }

    if (savedDarkMode) {
      setIsDark(JSON.parse(savedDarkMode))
    } else if (window.matchMedia?.("(prefers-color-scheme: dark)").matches) {
      setIsDark(true)
    }
  }, [])

  // Save to localStorage whenever subjects change
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("paperTrackerData", JSON.stringify(subjects))
    }
  }, [subjects, mounted])

  // Save dark mode preference
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("paperTrackerDarkMode", JSON.stringify(isDark))
      if (isDark) {
        document.documentElement.classList.add("dark")
      } else {
        document.documentElement.classList.remove("dark")
      }
    }
  }, [isDark, mounted])

  const togglePaper = (subjectId: string, year: number, paperId: number) => {
    setSubjects(
      subjects.map((subject) => {
        if (subject.id === subjectId) {
          return {
            ...subject,
            years: subject.years.map((y) => {
              if (y.year === year) {
                return {
                  ...y,
                  papers: y.papers.map((p) => (p.id === paperId ? { ...p, completed: !p.completed } : p)),
                }
              }
              return y
            }),
          }
        }
        return subject
      }),
    )
  }

  const toggleYearExpand = (subjectId: string, year: number) => {
    setSubjects(
      subjects.map((subject) => {
        if (subject.id === subjectId) {
          return {
            ...subject,
            years: subject.years.map((y) => (y.year === year ? { ...y, expanded: !y.expanded } : y)),
          }
        }
        return subject
      }),
    )
  }

  const addCustomYear = (subjectId: string, newYear: number) => {
    setSubjects(
      subjects.map((subject) => {
        if (subject.id === subjectId) {
          const paperCount = subject.years[0]?.papers.length || 3
          const newYearData = {
            year: newYear,
            papers: Array.from({ length: paperCount }, (_, i) => ({
              id: i + 1,
              name: `Paper ${i + 1}`,
              completed: false,
            })),
            expanded: true,
          }
          return {
            ...subject,
            years: [newYearData, ...subject.years].sort((a, b) => b.year - a.year),
          }
        }
        return subject
      }),
    )
  }

  if (!mounted) {
    return <div className="w-full h-screen bg-background" />
  }

  return (
    <div className={isDark ? "dark" : ""}>
      <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
        <Header isDark={isDark} onToggleDarkMode={() => setIsDark(!isDark)} />

        <main className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-20">
            {subjects.map((subject) => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                onTogglePaper={togglePaper}
                onToggleYear={toggleYearExpand}
                onAddYear={addCustomYear}
              />
            ))}
          </div>
        </main>

        <FloatingButton isDark={isDark} onToggleDarkMode={() => setIsDark(!isDark)} />
      </div>
    </div>
  )
}
