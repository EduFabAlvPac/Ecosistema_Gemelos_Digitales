"use client"

import { useEffect, useState } from "react"

interface ScoreCircleProps {
  value: number
  max: number
  label: string
  size?: number
  strokeWidth?: number
}

export function ScoreCircle({ 
  value, 
  max, 
  label, 
  size = 160,
  strokeWidth = 10
}: ScoreCircleProps) {
  const [progress, setProgress] = useState(0)
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const percentage = (value / max) * 100
  const offset = circumference - (progress / 100) * circumference

  useEffect(() => {
    const timer = setTimeout(() => {
      setProgress(percentage)
    }, 100)
    return () => clearTimeout(timer)
  }, [percentage])

  const gradientId = `score-gradient-${value}`

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
        >
          <defs>
            <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F5C842" />
              <stop offset="50%" stopColor="#00BFA5" />
              <stop offset="100%" stopColor="#4CAF50" />
            </linearGradient>
          </defs>
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#1C2A40"
            strokeWidth={strokeWidth}
          />
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={`url(#${gradientId})`}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-foreground">{value}</span>
          {label && <span className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{label}</span>}
        </div>
      </div>
    </div>
  )
}
