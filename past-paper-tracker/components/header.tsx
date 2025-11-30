"use client"

import { Moon, Sun } from "lucide-react"

interface HeaderProps {
  isDark: boolean
  onToggleDarkMode: () => void
}

export default function Header({ isDark, onToggleDarkMode }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">📘</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-balance">Past Paper Tracker</h1>
              <p className="text-sm text-muted-foreground">Master your A-Level revision</p>
            </div>
          </div>

          <button
            onClick={onToggleDarkMode}
            className="p-2.5 rounded-lg bg-muted hover:bg-border transition-colors duration-200"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="w-5 h-5 text-accent" /> : <Moon className="w-5 h-5 text-primary" />}
          </button>
        </div>
      </div>
    </header>
  )
}
