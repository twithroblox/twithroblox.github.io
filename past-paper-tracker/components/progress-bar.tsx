interface ProgressBarProps {
  progress: number
}

export default function ProgressBar({ progress }: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="h-2 rounded-full bg-border overflow-hidden shadow-inner">
        <div
          className="h-full rounded-full bg-gradient-to-r from-accent to-primary transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
