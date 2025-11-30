"use client"

import { Moon, Sun } from "lucide-react"

interface FloatingButtonProps {
  isDark: boolean
  onToggleDarkMode: () => void
}

export default function FloatingButton({ isDark, onToggleDarkMode }: FloatingButtonProps) {
  return (
    <button
      onClick={onToggleDarkMode}
      className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-gradient-to-br from-accent to-primary text-accent-foreground shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 flex items-center justify-center z-50"
      aria-label="Toggle dark mode"
    >
      {isDark ? <Sun className="w-6 h-6" /> : <Moon className="w-6 h-6" />}
    </button>
  )
}
